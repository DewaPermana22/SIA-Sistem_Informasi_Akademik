using System.Security.Claims;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sia_api_cs.DTO.Request;
using sia_api_cs.DTO.Response;
using sia_api_cs.Models;

namespace sia_api_cs.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class newsController : ControllerBase
    {
        private readonly AppDbContext db;
        private readonly IMapper _mapper;
        private readonly IWebHostEnvironment env;

        public newsController(AppDbContext context, IMapper mapper, IWebHostEnvironment _env)
        {
            db = context;
            _mapper = mapper;
            env = _env;
        }

        [HttpGet("latest")]
        public async Task<IActionResult> GetLatestNews()
        {
            var newsLatestData = await db
                .Berita.OrderByDescending(nl => nl.CreatedAt)
                .Take(8)
                .Include(d => d.Kategori)
                .Include(d => d.User)
                .OrderByDescending(b => b.CreatedAt)
                .ToListAsync();

            if (!newsLatestData.Any())
            {
                return NotFound(new { message = "Belum ada Berita terbaru untuk saat ini!" });
            }

            return Ok(
                new
                {
                    success = true,
                    message = "Berhasil mengambil data berita terbaru!",
                    data = _mapper.Map<List<NewsResponse>>(newsLatestData),
                }
            );
        }

        [HttpGet("all")]
        public async Task<IActionResult> getAllNews(int page = 1, int limit = 20)
        {
            var allNews = await db
                .Berita.Include(d => d.Kategori)
                .Include(d => d.User)
                .OrderByDescending(b => b.CreatedAt)
                .Skip((page - 1) * limit)
                .Take(limit)
                .ToListAsync();

            var totalData = await db.Berita.CountAsync();

            if (allNews != null)
            {
                return Ok(
                    new
                    {
                        success = true,
                        message = "Success getting all news data!",
                        data = _mapper.Map<List<NewsResponse>>(allNews),
                        currentPage = page,
                        dataPerPage = limit,
                        totalData,
                        totalPages = (int)Math.Ceiling(totalData / (double)limit),
                    }
                );
            }
            else
            {
                return NotFound(new { message = "Cannot found news Data!" });
            }
        }

        [HttpGet("detail/{id}")]
        public async Task<IActionResult> GetNewsDetail(int id)
        {
            var newsDetail = await db
                .Berita.Include(d => d.Kategori)
                .Include(d => d.User)
                .FirstOrDefaultAsync(f => f.Id == id);
            if (newsDetail != null)
            {
                newsDetail.Views += 1;
                await db.SaveChangesAsync();

                return Ok(
                    new
                    {
                        success = true,
                        message = "Success getting news detail!",
                        data = _mapper.Map<NewsDetailResponse>(newsDetail),
                    }
                );
            }
            else
            {
                return NotFound(new { message = "Cannot found news detail!" });
            }
        }

        [HttpGet("mynews/list")]
        [Authorize]
        public async Task<IActionResult> GetMyNewsData(int page = 1, int limit = 10)
        {
            var userIdClaim = User.FindFirstValue("UserID");
            if (string.IsNullOrEmpty(userIdClaim))
            {
                return Unauthorized(new { message = "Invalid token or user ID not found" });
            }

            var id_logedIn = Convert.ToInt32(userIdClaim);

            var totalData = await db.Berita.Where(b => b.UserId == id_logedIn).CountAsync();

            var data = await db
                .Berita.Where(b => b.UserId == id_logedIn)
                .Include(d => d.User)
                .Include(d => d.Kategori)
                .OrderByDescending(b => b.CreatedAt)
                .Skip((page - 1) * limit)
                .Take(limit)
                .ToListAsync();
            return Ok(
                new
                {
                    success = true,
                    message = "Success upload news!",
                    data = _mapper.Map<List<NewsResponse>>(data),
                    currentPage = page,
                    dataPerPage = limit,
                    totalData,
                    totalPages = (int)Math.Ceiling(totalData / (double)limit),
                }
            );
        }

        [HttpPost("upload")]
        [Authorize]
        public async Task<IActionResult> NewsUpload(IFormFile file, [FromForm] NewsRequest nwReq)
        {
            var userIdClaim = User.FindFirstValue("UserID");
            if (string.IsNullOrEmpty(userIdClaim))
            {
                return Unauthorized(new { message = "Invalid token or user ID not found" });
            }

            var id_logedIn = Convert.ToInt32(userIdClaim);

            if (file == null || file.Length == 0)
                return BadRequest("File is empty or null.");

            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif" };
            var extension = Path.GetExtension(file.FileName).ToLower();

            if (!allowedExtensions.Contains(extension))
                return BadRequest("Invalid file type. Only JPG, PNG, and GIF are allowed.");

            if (file.Length > 2 * 1024 * 1024) // 2 MB
                return BadRequest("File size exceeds 2MB.");

            var kategori = await db.KategoriBerita.FindAsync(nwReq.kategori_id);
            if (kategori == null)
                return BadRequest(new { message = "Invalid KategoriId. Kategori not found." });

            var folderPath = Path.Combine(env.WebRootPath, "uploads/news");
            if (!Directory.Exists(folderPath))
            {
                Directory.CreateDirectory(folderPath);
            }

            var fileName = Guid.NewGuid().ToString() + extension;
            var filePath = Path.Combine(folderPath, fileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            string GenerateSlug(string title)
            {
                string slug = title.ToLowerInvariant();

                slug = System.Text.RegularExpressions.Regex.Replace(slug, @"[^a-z0-9\s-]", "");

                slug = System.Text.RegularExpressions.Regex.Replace(slug, @"\s+", "-").Trim('-');

                if (slug.Length > 80)
                    slug = slug.Substring(0, 80);

                return slug;
            }

            var slug = GenerateSlug(nwReq.judul);

            var addNews = new Beritum()
            {
                Judul = nwReq.judul,
                Isi = nwReq.isi,
                KategoriId = nwReq.kategori_id,
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now,
                Gambar = fileName,
                UserId = id_logedIn,
                Slug = slug,
            };

            db.Berita.Add(addNews);
            await db.SaveChangesAsync();

            var url = $"{Request.Scheme}://{Request.Host}/uploads/news/{fileName}";
            return Ok(
                new
                {
                    success = true,
                    message = "Success upload news!",
                    data = new
                    {
                        addNews.Id,
                        addNews.Judul,
                        addNews.Slug,
                        GambarUrl = url,
                        addNews.CreatedAt,
                    },
                }
            );
        }

        [HttpPut("edit/{id}")]
        [Authorize]
        public async Task<IActionResult> NewsEdit(
            IFormFile? file,
            [FromForm] NewsEditRequest? nwReq,
            long id
        )
        {
            var news = await db.Berita.FindAsync(id);
            if (news == null)
                return NotFound(new { message = "News not found" });

            if (!string.IsNullOrWhiteSpace(nwReq.judul))
            {
                news.Judul = nwReq.judul.Trim();

                string GenerateSlug(string title)
                {
                    string slug = title.ToLowerInvariant();
                    slug = System.Text.RegularExpressions.Regex.Replace(slug, @"[^a-z0-9\s-]", "");
                    slug = System
                        .Text.RegularExpressions.Regex.Replace(slug, @"\s+", "-")
                        .Trim('-');

                    if (slug.Length > 80)
                        slug = slug.Substring(0, 80);

                    return slug;
                }

                news.Slug = GenerateSlug(nwReq.judul);
            }

            if (!string.IsNullOrWhiteSpace(nwReq.isi))
            {
                news.Isi = nwReq.isi.Trim();
            }

            if (nwReq.kategori_id.HasValue && nwReq.kategori_id.Value > 0)
            {
                var kategori = await db.KategoriBerita.FindAsync(nwReq.kategori_id.Value);
                if (kategori == null)
                    return BadRequest(new { message = "Invalid KategoriId. Kategori not found." });

                news.KategoriId = nwReq.kategori_id.Value;
            }

            // Update gambar jika ada file baru
            if (file != null && file.Length > 0)
            {
                var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif" };
                var extension = Path.GetExtension(file.FileName).ToLower();

                if (!allowedExtensions.Contains(extension))
                    return BadRequest("Invalid file type. Only JPG, PNG, and GIF are allowed.");

                if (file.Length > 2 * 1024 * 1024) // 2 MB
                    return BadRequest("File size exceeds 2MB.");

                var folderPath = Path.Combine(env.WebRootPath, "uploads/news");
                if (!Directory.Exists(folderPath))
                {
                    Directory.CreateDirectory(folderPath);
                }

                // Hapus gambar lama jika ada
                if (!string.IsNullOrWhiteSpace(news.Gambar))
                {
                    var oldFilePath = Path.Combine(folderPath, news.Gambar);

                    if (System.IO.File.Exists(oldFilePath) && !Directory.Exists(oldFilePath))
                    {
                        try
                        {
                            System.IO.File.Delete(oldFilePath);
                        }
                        catch (Exception ex)
                        {
                            Console.WriteLine($"Failed to delete old image: {ex.Message}");
                        }
                    }
                }

                // Upload gambar baru
                var fileName = Guid.NewGuid().ToString() + extension;
                var filePath = Path.Combine(folderPath, fileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                news.Gambar = fileName;
            }

            news.UpdatedAt = DateTime.Now;

            db.Berita.Update(news);
            await db.SaveChangesAsync();

            var url = !string.IsNullOrWhiteSpace(news.Gambar)
                ? $"{Request.Scheme}://{Request.Host}/uploads/news/{news.Gambar}"
                : null;

            return Ok(
                new
                {
                    success = true,
                    message = "Success update news!",
                    data = new
                    {
                        news.Id,
                        news.Judul,
                        news.Slug,
                        news.Isi,
                        news.KategoriId,
                        GambarUrl = url,
                        news.UpdatedAt,
                    },
                }
            );
        }

        [HttpDelete("delete/{id}")]
        [Authorize]
        public async Task<IActionResult> NewsDelete(long id)
        {
            var news = await db.Berita.FindAsync(id);
            if (news == null)
                return BadRequest(new { message = "Invalid Id. News not found." });

            if (string.IsNullOrEmpty(news.Gambar))
            {
                return BadRequest(
                    new { message = "News image not found or image filename is null." }
                );
            }

            var filePath = Path.Combine(
                Directory.GetCurrentDirectory(),
                "wwwroot",
                "uploads/news",
                news.Gambar
            );

            try
            {
                // cek kalau ada file gambarnya → hapus
                if (System.IO.File.Exists(filePath))
                {
                    var fileInfo = new FileInfo(filePath);

                    if (!string.IsNullOrEmpty(fileInfo.Extension))
                    {
                        System.IO.File.Delete(filePath);
                    }
                }

                // hapus data di database
                db.Berita.Remove(news);
                await db.SaveChangesAsync();

                return Ok(new { message = "News and image deleted successfully!" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = $"Error deleting file/news: {ex.Message}" });
            }
        }
    }
}
