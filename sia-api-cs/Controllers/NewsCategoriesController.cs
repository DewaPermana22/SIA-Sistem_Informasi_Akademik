using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace sia_api_cs.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class news_categoriesController : ControllerBase
    {
        private readonly ServiceWrapper svc;

        public news_categoriesController(ServiceWrapper sv)
        {
            svc = sv;
        }

        [HttpGet]
        public async Task<IActionResult> GetNewsKategori()
        {
            var data = await svc
                .Db.KategoriBerita.Select(nc => new { Id = nc.Id, Nama = nc.Kategori })
                .ToListAsync();
            if (data.Count == 0)
            {
                return NotFound(
                    new { success = false, message = "Cannot found news category data!" }
                );
            }

            return Ok(
                new
                {
                    success = true,
                    message = "Succesful getting news categories data!",
                    data = data,
                }
            );
        }
    }
}
