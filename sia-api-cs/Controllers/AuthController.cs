using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using sia_api_cs.DTO.Authentication;
using sia_api_cs.Helpers;
using sia_api_cs.Models;

namespace sia_api_cs.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class authController : ControllerBase
    {
        readonly IConfiguration _config;
        readonly AppDbContext _db;
        readonly ILogger<authController> _logger;

        public authController(
            IConfiguration configuration,
            AppDbContext db,
            ILogger<authController> logger
        )
        {
            _config = configuration;
            _db = db;
            _logger = logger;
        }

        //Fungsi set Token ke Cookies
        private void SetSecureCookies(string accessToken, string refreshToken)
        {
            var isProduction = !HttpContext
                .RequestServices.GetService<IWebHostEnvironment>()!
                .IsDevelopment();

            // Access token di cookie untuk automatic sending
            var accessTokenCookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = isProduction,
                SameSite = SameSiteMode.Strict,
                Expires = DateTime.UtcNow.AddMinutes(
                    Convert.ToDouble(_config["JWT:AccessTokenExpirationMinutes"])
                ),
                Path = "/",
            };

            // Refresh token HANYA di httpOnly cookie (lebih secure)
            var refreshTokenCookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = isProduction,
                SameSite = SameSiteMode.Strict,
                Expires = DateTime.UtcNow.AddDays(
                    Convert.ToDouble(_config["JWT:RefreshTokenExpirationDays"])
                ),
                Path = "/api/auth", // ✅ Restrict path
            };

            Response.Cookies.Append("accessToken", accessToken, accessTokenCookieOptions);
            Response.Cookies.Append("refreshToken", refreshToken, refreshTokenCookieOptions);
        }

        //Fungsi Generate Token
        private string GenerateToken(User user)
        {
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["JWT:TokenSecret"]!));

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim("UserID", user.Id.ToString(), ClaimValueTypes.Integer),
                new Claim("RoleID", user.RoleId.ToString(), ClaimValueTypes.Integer),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
                new Claim(
                    JwtRegisteredClaimNames.Iat,
                    new DateTimeOffset(DateTime.UtcNow).ToUnixTimeSeconds().ToString(),
                    ClaimValueTypes.Integer64
                ),
            };

            var token = new JwtSecurityToken(
                issuer: _config["JWT:Issuer"],
                audience: _config["JWT:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(
                    Convert.ToDouble(_config["JWT:AccessTokenExpirationMinutes"]!)
                ),
                signingCredentials: new SigningCredentials(
                    key,
                    SecurityAlgorithms.HmacSha256Signature
                )
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        private string GenerateRefreshToken()
        {
            var randomNumber = new byte[32];
            using var rng = RandomNumberGenerator.Create();
            rng.GetBytes(randomNumber);
            return Convert.ToBase64String(randomNumber);
        }

        //Logika untuk refresh token jwt
        private async Task<RefreshToken> GenerateRefreshTokenAsync(long userId)
        {
            var rfrshToken = new RefreshToken
            {
                UserId = userId,
                Token = GenerateRefreshToken(),
                Expires = DateTime.UtcNow.AddDays(
                    Convert.ToDouble(_config["JWT:RefreshTokenExpirationDays"])
                ),
            };

            _db.RefreshTokens.Add(rfrshToken);
            await _db.SaveChangesAsync();

            return rfrshToken;
        }

        //Login Endpoint
        [HttpPost("login")]
        public async Task<IActionResult> Login(AuthDTO dto)
        {
            try
            {
                var user = await _db.Users.FirstOrDefaultAsync(usr => usr.Email == dto.email);

                if (user == null || !PasswordHelper.VerifyPassword(dto.password, user.Password))
                {
                    return Unauthorized(new { message = "Invalid credentials" });
                }

                // Cleanup old tokens
                var oldTokens = _db.RefreshTokens.Where(rt => rt.UserId == user.Id);
                if (oldTokens.Any())
                {
                    _db.RefreshTokens.RemoveRange(oldTokens);
                    await _db.SaveChangesAsync();
                }

                string accessToken = GenerateToken(user);
                var refreshToken = await GenerateRefreshTokenAsync(user.Id);
                SetSecureCookies(accessToken, refreshToken.Token);
                return Ok(
                    new
                    {
                        success = true,
                        access_token = accessToken,
                        refresh_token = refreshToken.Token,
                        expires_in = Convert.ToInt32(_config["JWT:AccessTokenExpirationMinutes"]!)
                            * 60,
                        user = new
                        {
                            id = user.Id,
                            email = user.Email,
                            role_id = user.RoleId,
                        },
                    }
                );
            }
            catch (Exception)
            {
                // _logger.LogError(ex, "Error during login process");
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        //Refresh Token Endpoint
        [HttpPost("refresh")]
        public async Task<IActionResult> RefreshToken(RefreshTokenDTO dto)
        {
            if (string.IsNullOrEmpty(dto.RefreshToken))
            {
                return BadRequest(new { message = "Refresh token is required" });
            }

            var storedToken = await _db
                .RefreshTokens.Include(rt => rt.User)
                .FirstOrDefaultAsync(rt => rt.Token == dto.RefreshToken);

            if (storedToken == null)
            {
                return Unauthorized(new { message = "Invalid Refresh Token!" });
            }

            if (!storedToken.IsActive)
            {
                return Unauthorized(new { message = "Refresh token Expired or Revoked" });
            }

            var newAccsToken = GenerateToken(storedToken.User);
            var newRefreshToken = await GenerateRefreshTokenAsync(storedToken.UserId);

            _db.RefreshTokens.Remove(storedToken);
            await _db.SaveChangesAsync();

            //Set cookie
            SetSecureCookies(newAccsToken, newRefreshToken.Token);

            return Ok(
                new
                {
                    accessToken = newAccsToken,
                    RefreshToken = newRefreshToken,
                    expiresIn = Convert.ToInt32(_config["Jwt:AccessTokenExpirationMinutes"]) * 60,
                }
            );
        }

        //Revoke Token Endpoint
        [HttpPost("revoke")]
        public async Task<IActionResult> RevokeToken(RefreshTokenDTO dto)
        {
            if (string.IsNullOrEmpty(dto.RefreshToken))
            {
                return BadRequest(new { message = "Refresh token is Required!" });
            }

            var rfreshToken = await _db.RefreshTokens.FirstOrDefaultAsync(rt =>
                rt.Token == dto.RefreshToken
            );

            if (rfreshToken == null)
            {
                return NotFound(
                    new { message = "Refresh Token not found!, please check your Token!" }
                );
            }

            if (!rfreshToken.IsActive)
            {
                return BadRequest(new { message = "Refresh Token already expired or revoked" });
            }

            rfreshToken.Revoked = DateTime.UtcNow;
            await _db.SaveChangesAsync();

            return Ok(new { message = "Refresh Token revoked succesfully!" });
        }

        //Logout Endpoint
        [HttpPost("logout")]
        public IActionResult Logout()
        {
            Response.Cookies.Delete("accessToken");
            Response.Cookies.Delete("refreshToken");

            return Ok(new { message = "Logout Successfuly!" });
        }
    }
}
