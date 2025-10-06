using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sia_api_cs.DTO.Response;

namespace sia_api_cs.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class classroomController : ControllerBase
    {
        private readonly ServiceWrapper svc;

        public classroomController(ServiceWrapper sv) => svc = sv;

        [HttpGet]
        public async Task<IActionResult> GetAllClassRoom()
        {
            var data = await svc.Db.Kelas.Include(x => x.WaliKelas).ToListAsync();
            return Ok(
                new
                {
                    success = true,
                    message = "Success getting all classes!",
                    data = svc.Mapper.Map<List<ClassRoomResponse>>(data),
                }
            );
        }

        [HttpGet("iteach")]
        [Authorize]
        public async Task<IActionResult> GetClassesITeach()
        {
            var userIdClaim = User.FindFirstValue("UserID");
            if (string.IsNullOrEmpty(userIdClaim))
            {
                return Unauthorized(new { message = "Invalid token or user ID not found" });
            }

            var id_logedIn = Convert.ToInt32(userIdClaim);

            try
            {
                var data = await svc
                    .Db.KelasGurus.Where(x => x.GuruId == id_logedIn)
                    .Include(x => x.Kelas)
                    .Include(x => x.Kelas.WaliKelas)
                    .ToListAsync();
                return Ok(
                    new
                    {
                        success = true,
                        message = "Success getting your classes!",
                        data = svc.Mapper.Map<List<ClassRoomResponse>>(data),
                    }
                );
            }
            catch (System.Exception ex)
            {
                return StatusCode(
                    500,
                    new
                    {
                        message = "Error getting your classes!",
                        error = ex.Message,
                        stackTrace = ex.StackTrace,
                    }
                );
            }
        }
    }
}
