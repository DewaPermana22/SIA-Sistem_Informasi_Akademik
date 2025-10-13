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

        [HttpGet("classroom/{classroomId}")]
        public async Task<IActionResult> GetStudentsByClassroom(int classroomId)
        {
            if (classroomId <= 0)
            {
                return BadRequest(new { success = false, message = "Invalid classroom ID!" });
            }

            var kelasSiswas = await _svc
                .Db.KelasSiswas.Include(ks => ks.Siswa)
                .Include(ks => ks.Kelas)
                .Where(ks => ks.KelasId == classroomId)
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
                    count = responseData.Count,
                }
            );
        }
    }
}
