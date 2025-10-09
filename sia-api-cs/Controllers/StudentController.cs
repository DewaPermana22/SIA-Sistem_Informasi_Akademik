using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sia_api_cs.DTO.Request;
using sia_api_cs.Helpers;

namespace sia_api_cs.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class studentController : ControllerBase
    {
        private readonly ServiceWrapper svc;

        public studentController(ServiceWrapper sv)
        {
            svc = sv;
        }

        [HttpPost()]
        [Authorize(Policy = "Guru")]
        public async Task<IActionResult> CreateStudent(UserRequest dto)
        {
            var addStudent = new Models.User
            {
                Name = dto.Username,
                Email = dto.Email,
                Password = PasswordHelper.GenerateAndHashDefaultPassword(dto.Username), // default password
                RoleId = 3,
                StatusId = 1,
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now,
            };

            var result = await svc.Db.Users.AddAsync(addStudent);
            var isSuccess = await svc.Db.SaveChangesAsync() > 0;

            if (!isSuccess)
            {
                return BadRequest(new { success = false, message = "Failed to create student!" });
            }
            return Ok(new { success = true, message = "Succesful creating student!" });
        }

        [HttpGet("classroom/{classroomId}")]
        public async Task<IActionResult> GetStudentsByClassroom(int classroomId)
        {
            var listIdSiswa = await svc
                .Db.KelasSiswas.Where(s => s.KelasId == classroomId)
                .Select(s => s.SiswaId)
                .ToListAsync();

            var dataSiswa = await svc
                .Db.Users
                .Where(u => listIdSiswa.Contains(u.Id) && u.RoleId == 3)
                .Select(u => u.Berita)
                .ToListAsync();

            if (dataSiswa.Count == 0)
            {
                return NotFound(new { success = false, message = "Cannot found student data!" });
            }

            return Ok(
                new
                {
                    success = true,
                    message = "Succesful getting student data!",
                    data = dataSiswa,
                }
            );
        }
    }
}
