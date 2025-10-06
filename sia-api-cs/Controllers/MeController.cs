using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using sia_api_cs.Models;

namespace sia_api_cs.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class meController : ControllerBase
    {
        private readonly AppDbContext db; 
        private readonly IConfiguration _config;

        public meController(AppDbContext context, IConfiguration configuration)
        {
            _config = configuration;
            db = context;
        }

        [HttpGet("data")]
        [Authorize]
        public IActionResult GetUserLogedIn()
        {
            var userIdClaim = User.FindFirstValue("UserID");
            if (string.IsNullOrEmpty(userIdClaim))
            {
                return Unauthorized(new { message = "Invalid token or user ID not found" });
            }

            var id_logedIn = Convert.ToInt32(userIdClaim);
            var data = db
                .Users.Where(f => f.Id == id_logedIn)
                .Select(c => new
                {
                    id = id_logedIn,
                    name = c.Name,
                    email = c.Email,
                    role_id = c.RoleId,
                    role_name = c.Role.Role,
                })
                .FirstOrDefault();

            if (data == null)
            {
                return NotFound(new { message = "User not found" });
            }

            return Ok(new { success = true, data = data });
        }
    }
}
