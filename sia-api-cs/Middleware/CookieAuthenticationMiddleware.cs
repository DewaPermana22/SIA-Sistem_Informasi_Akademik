using System;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace sia_api_cs.Middleware;

public class CookieAuthenticationMiddleware
{
    private readonly RequestDelegate _next;
    private readonly IConfiguration _config;

    public CookieAuthenticationMiddleware(RequestDelegate next, IConfiguration config)
    {
        _next = next;
        _config = config;
    }

    public async Task Invoke(HttpContext context)
    {
        var path = context.Request.Path;

        // Only process API routes
        if (path.StartsWithSegments("/api"))
        {
            var token = GetTokenFromRequest(context);

            if (!string.IsNullOrEmpty(token))
            {
                // Validate token and set user principal
                var principal = ValidateToken(token);
                if (principal != null)
                {
                    context.User = principal;
                }
            }
        }

        await _next(context);
    }

    private string GetTokenFromRequest(HttpContext context)
    {
        // 1. Check Authorization header first
        var authHeader = context.Request.Headers["Authorization"].FirstOrDefault();
        if (!string.IsNullOrEmpty(authHeader) && authHeader.StartsWith("Bearer "))
        {
            return authHeader.Substring("Bearer ".Length).Trim();
        }

        // 2. Check cookie
        return context.Request.Cookies["accessToken"] ?? string.Empty;
    }

    private ClaimsPrincipal? ValidateToken(string token)
    {
        try
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(_config["Jwt:TokenSecret"]!);

            var principal = tokenHandler.ValidateToken(
                token,
                new TokenValidationParameters
                {
                    ValidateIssuerSigningKey = true,
                    IssuerSigningKey = new SymmetricSecurityKey(key),
                    ValidateIssuer = false,
                    ValidateAudience = false,
                    ClockSkew = TimeSpan.Zero,
                },
                out SecurityToken validatedToken
            );

            return principal;
        }
        catch
        {
            return null;
        }
    }
}

// Extension method untuk registrasi middleware
public static class CookieAuthenticationMiddlewareExtensions
{
    public static IApplicationBuilder UseCookieAuthentication(this IApplicationBuilder builder)
    {
        return builder.UseMiddleware<CookieAuthenticationMiddleware>();
    }
}
