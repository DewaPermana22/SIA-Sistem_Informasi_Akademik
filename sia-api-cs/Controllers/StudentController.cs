using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sia_api_cs.DTO.Request;
using sia_api_cs.DTO.Response;
using sia_api_cs.Helpers;

namespace sia_api_cs.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class studentController : ControllerBase
    {
        private readonly ServiceWrapper _svc;

        public studentController(ServiceWrapper svc)
        {
            _svc = svc;
        }

        [HttpGet("detail/{studentId}")]
        [Authorize(Policy = "Guru")]
        public async Task<IActionResult> GetStudentById(int studentId)
        {
            if (studentId <= 0)
            {
                return BadRequest(new { success = false, message = "Invalid student ID!" });
            }

            try
            {
                var studentData = await _svc
                    .Db.KelasSiswas.Include(ks => ks.Siswa)
                    .Include(ks => ks.Kelas)
                    .FirstOrDefaultAsync(ks => ks.SiswaId == studentId);

                if (studentData == null)
                {
                    return NotFound(
                        new { success = false, message = "Student not found with the provided ID!" }
                    );
                }

                return Ok(
                    new
                    {
                        success = true,
                        message = "Student retrieved successfully!",
                        data = _svc.Mapper.Map<StudentDetailResponse>(studentData),
                    }
                );
            }
            catch (Exception ex)
            {
                return StatusCode(
                    500,
                    new
                    {
                        success = false,
                        message = "An error occurred while retrieving student data.",
                        error = ex.Message,
                    }
                );
            }
        }

        [HttpPost]
        [Authorize(Policy = "Guru")]
        public async Task<IActionResult> CreateStudent(UserRequest dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Username) || string.IsNullOrWhiteSpace(dto.Email))
            {
                return BadRequest(
                    new { success = false, message = "Username and email are required!" }
                );
            }

            await using var transaction = await _svc.Db.Database.BeginTransactionAsync();

            try
            {
                var student = new Models.User
                {
                    Name = dto.Username.Trim(),
                    Email = dto.Email.Trim(),
                    Password = PasswordHelper.GenerateAndHashDefaultPassword(dto.Username),
                    RoleId = 4,
                    StatusId = 2,
                    CreatedAt = DateTime.Now,
                    UpdatedAt = DateTime.Now,
                };

                await _svc.Db.Users.AddAsync(student);
                var saveResult = await _svc.Db.SaveChangesAsync();

                if (saveResult == 0)
                {
                    await transaction.RollbackAsync();
                    return BadRequest(
                        new { success = false, message = "Failed to create student!" }
                    );
                }

                var classStudent = new Models.KelasSiswa
                {
                    KelasId = dto.KelasId,
                    SiswaId = student.Id,
                    CreatedAt = DateTime.Now,
                    UpdatedAt = DateTime.Now,
                };

                await _svc.Db.KelasSiswas.AddAsync(classStudent);
                await _svc.Db.SaveChangesAsync();
                await transaction.CommitAsync();

                return Ok(
                    new
                    {
                        success = true,
                        message = "Student created successfully!",
                        studentId = student.Id,
                    }
                );
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.Message);
                await transaction.RollbackAsync();
                return StatusCode(
                    500,
                    new { success = false, message = "An error occurred while creating student." }
                );
            }
        }

        [HttpPut("{studentId}")]
        [Authorize(Policy = "Guru")]
        public async Task<IActionResult> UpdateStudent(
            int studentId,
            [FromForm] StudentRequest.UpdateStudentRequest dto
        )
        {
            if (studentId <= 0)
            {
                return BadRequest(new { success = false, message = "Invalid student ID!" });
            }

            await using var transaction = await _svc.Db.Database.BeginTransactionAsync();

            try
            {
                var student = await _svc
                    .Db.KelasSiswas.Include(ks => ks.Siswa)
                    .FirstOrDefaultAsync(u => u.SiswaId == studentId && u.Siswa.RoleId == 4);

                if (student == null)
                {
                    return NotFound(
                        new { success = false, message = "Student not found with the provided ID!" }
                    );
                }

                // Update student data
                if (!string.IsNullOrWhiteSpace(dto.Username))
                    student.Siswa.Name = dto.Username.Trim();

                if (!string.IsNullOrWhiteSpace(dto.Email))
                    student.Siswa.Email = dto.Email.Trim();

                if (!string.IsNullOrWhiteSpace(dto.Nis))
                    student.Nis = dto.Nis.Trim();

                if (!string.IsNullOrWhiteSpace(dto.Nisn))
                    student.Nisn = dto.Nisn.Trim();

                if (!string.IsNullOrWhiteSpace(dto.JenisKelamin))
                    student.JenisKelamin = dto.JenisKelamin.Trim();

                if (!string.IsNullOrWhiteSpace(dto.NoHp))
                    student.NoHp = dto.NoHp.Trim();

                if (!string.IsNullOrWhiteSpace(dto.TempatTanggalLahir))
                    student.TempatTanggalLahir = dto.TempatTanggalLahir.Trim();

                if (!string.IsNullOrWhiteSpace(dto.Agama))
                    student.Agama = dto.Agama.Trim();

                if (!string.IsNullOrWhiteSpace(dto.NamaAyah))
                    student.NamaAyah = dto.NamaAyah.Trim();

                if (!string.IsNullOrWhiteSpace(dto.NamaIbu))
                    student.NamaIbu = dto.NamaIbu.Trim();

                if (!string.IsNullOrWhiteSpace(dto.Alamat))
                    student.Alamat = dto.Alamat.Trim();

                if (dto.Angkatan > 0)
                    student.Angkatan = Convert.ToInt32(dto.Angkatan);

                if (dto.Foto != null && dto.Foto.Length > 0)
                {
                    var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".webp" };
                    var extension = Path.GetExtension(dto.Foto.FileName).ToLowerInvariant();

                    if (!allowedExtensions.Contains(extension))
                    {
                        await transaction.RollbackAsync();
                        return BadRequest(
                            new
                            {
                                success = false,
                                message = "Invalid file type. Only images are allowed!",
                            }
                        );
                    }

                    // Validate file size (max 5MB)
                    if (dto.Foto.Length > 5 * 1024 * 1024)
                    {
                        await transaction.RollbackAsync();
                        return BadRequest(
                            new { success = false, message = "File size exceeds 5MB limit!" }
                        );
                    }

                    var fileName = $"{Guid.NewGuid()}{extension}";
                    var uploadsFolder = Path.Combine(
                        Directory.GetCurrentDirectory(),
                        "wwwroot",
                        "uploads",
                        "students"
                    );

                    if (!Directory.Exists(uploadsFolder))
                    {
                        Directory.CreateDirectory(uploadsFolder);
                    }

                    var filePath = Path.Combine(uploadsFolder, fileName);

                    if (!string.IsNullOrWhiteSpace(student.Foto))
                    {
                        var oldFilePath = Path.Combine(
                            Directory.GetCurrentDirectory(),
                            "wwwroot",
                            student.Foto.TrimStart('/')
                        );
                        if (System.IO.File.Exists(oldFilePath))
                        {
                            System.IO.File.Delete(oldFilePath);
                        }
                    }

                    using (var stream = new FileStream(filePath, FileMode.Create))
                    {
                        await dto.Foto.CopyToAsync(stream);
                    }

                    student.Foto = fileName;
                }

                student.UpdatedAt = DateTime.Now;
                student.Siswa.UpdatedAt = DateTime.Now;

                _svc.Db.KelasSiswas.Update(student);
                var saveResult = await _svc.Db.SaveChangesAsync();

                if (saveResult == 0)
                {
                    await transaction.RollbackAsync();
                    return BadRequest(
                        new { success = false, message = "Failed to update student!" }
                    );
                }

                // Update class if provided
                if (dto.KelasId.HasValue && dto.KelasId.Value > 0)
                {
                    student.KelasId = dto.KelasId.Value;
                    student.UpdatedAt = DateTime.Now;
                    _svc.Db.KelasSiswas.Update(student);
                    await _svc.Db.SaveChangesAsync();
                }

                await transaction.CommitAsync();

                return Ok(
                    new
                    {
                        success = true,
                        message = "Student updated successfully!",
                        studentId = student.Id,
                    }
                );
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.Message);
                await transaction.RollbackAsync();
                return StatusCode(
                    500,
                    new { success = false, message = "An error occurred while updating student." }
                );
            }
        }

        [HttpDelete("{studentId}")]
        [Authorize(Policy = "Guru")]
        public async Task<IActionResult> DeleteStudent(int studentId)
        {
            if (studentId <= 0)
            {
                return BadRequest(new { success = false, message = "Invalid student ID!" });
            }

            await using var transaction = await _svc.Db.Database.BeginTransactionAsync();

            try
            {
                var student = await _svc.Db.Users.FirstOrDefaultAsync(u =>
                    u.Id == studentId && u.RoleId == 4
                );

                if (student == null)
                {
                    return NotFound(
                        new { success = false, message = "Student not found with the provided ID!" }
                    );
                }

                var kelasSiswa = await _svc
                    .Db.KelasSiswas.Where(ks => ks.SiswaId == studentId)
                    .ToListAsync();

                if (kelasSiswa.Any())
                {
                    _svc.Db.KelasSiswas.RemoveRange(kelasSiswa);
                    await _svc.Db.SaveChangesAsync();
                }

                // Delete student user
                _svc.Db.Users.Remove(student);
                var saveResult = await _svc.Db.SaveChangesAsync();

                if (saveResult == 0)
                {
                    await transaction.RollbackAsync();
                    return BadRequest(
                        new { success = false, message = "Failed to delete student!" }
                    );
                }

                await transaction.CommitAsync();

                return Ok(new { success = true, message = "Student deleted successfully!" });
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.Message);
                await transaction.RollbackAsync();
                return StatusCode(
                    500,
                    new { success = false, message = "An error occurred while deleting student." }
                );
            }
        }

        [HttpGet("classroom/{classroomId}")]
        [Authorize(Policy = "Guru")]
        public async Task<IActionResult> GetStudentsByClassroom(
            int classroomId,
            int page = 1,
            int limit = 10,
            string query = ""
        )
        {
            if (classroomId <= 0)
            {
                return BadRequest(new { success = false, message = "Invalid classroom ID!" });
            }

            try
            {
                var baseQuery = _svc
                    .Db.KelasSiswas.Include(ks => ks.Siswa)
                    .Include(ks => ks.Kelas)
                    .Where(ks => ks.KelasId == classroomId);

                if (!string.IsNullOrWhiteSpace(query))
                {
                    var normalizedQuery = query.Trim().ToLower();
                    baseQuery = baseQuery.Where(ks =>
                        (
                            ks.Siswa != null
                            && ks.Siswa.Name != null
                            && ks.Siswa.Name.ToLower().Contains(normalizedQuery)
                        )
                        || (ks.Nisn != null && ks.Nisn.ToLower().Contains(normalizedQuery))
                        || (ks.Nis != null && ks.Nis.ToLower().Contains(normalizedQuery))
                        || (
                            ks.Siswa != null
                            && ks.Siswa.Email != null
                            && ks.Siswa.Email.ToLower().Contains(normalizedQuery)
                        )
                        || (
                            ks.Kelas != null
                            && ks.Kelas.NamaKelas != null
                            && ks.Kelas.NamaKelas.ToLower().Contains(normalizedQuery)
                        )
                    );
                }

                var totalData = await baseQuery.CountAsync();

                var kelasSiswas = await baseQuery
                    .Skip((page - 1) * limit)
                    .Take(limit)
                    .ToListAsync();

                if (!kelasSiswas.Any())
                {
                    return NotFound(
                        new { success = false, message = "No students found in this classroom!" }
                    );
                }

                var responseData = _svc.Mapper.Map<List<StudentResponse>>(kelasSiswas);

                return Ok(
                    new
                    {
                        success = true,
                        message = "Students retrieved successfully!",
                        data = responseData,
                        currentPage = page,
                        dataPerPage = limit,
                        totalData,
                        totalPages = (int)Math.Ceiling(totalData / (double)limit),
                    }
                );
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.Message);
                return StatusCode(500, new { success = false, message = "Internal server error" });
            }
        }
    }
}
