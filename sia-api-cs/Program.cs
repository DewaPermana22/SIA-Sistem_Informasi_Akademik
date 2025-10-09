using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using sia_api_cs.Controllers;
using sia_api_cs.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAuthorization(options =>
{
    // Policy berdasarkan RoleID
    options.AddPolicy("Admin", policy => policy.RequireClaim("RoleID", "1"));

    options.AddPolicy("Guru", policy => policy.RequireClaim("RoleID", "2"));

    options.AddPolicy("Siswa", policy => policy.RequireClaim("RoleID", "3"));

    // Policy kombinasi (Admin OR Guru)
    options.AddPolicy("AdminOrGuru", policy => policy.RequireClaim("RoleID", "1", "2"));

    // Policy kombinasi (Admin OR Guru OR Siswa)
    options.AddPolicy("AllRoles", policy => policy.RequireClaim("RoleID", "1", "2", "3"));
});

builder
    .Services.AddControllers()
    .AddJsonOptions(x =>
        x.JsonSerializerOptions.ReferenceHandler = System
            .Text
            .Json
            .Serialization
            .ReferenceHandler
            .IgnoreCycles
    );
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddDbContext<AppDbContext>();
builder.Services.AddSwaggerGen();
builder
    .Services.AddAuthentication()
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(builder.Configuration["JWT:TokenSecret"]!)
            ),
            ValidateIssuer = false,
            ValidateAudience = false,
            ValidateLifetime = true,
            ClockSkew = TimeSpan.Zero,
            RequireExpirationTime = true,
        };

        options.Events = new JwtBearerEvents
        {
            OnMessageReceived = context =>
            {
                var token = string.Empty;

                // Priority 1: Authorization header
                var authHeader = context.Request.Headers["Authorization"].FirstOrDefault();
                if (!string.IsNullOrEmpty(authHeader) && authHeader.StartsWith("Bearer "))
                {
                    token = authHeader.Split(" ").Last();
                }

                // Priority 2: Cookie fallback
                if (string.IsNullOrEmpty(token))
                {
                    token = context.Request.Cookies["accessToken"];
                }

                if (!string.IsNullOrEmpty(token))
                {
                    context.Token = token;
                }

                return Task.CompletedTask;
            },
        };
    });

builder.Services.AddCors(opt =>
{
    opt.AddPolicy(
        "AllowWithCredentials",
        policy =>
        {
            policy
                .WithOrigins("http://localhost:3000")
                .AllowAnyHeader()
                .AllowAnyMethod()
                .AllowCredentials();
        }
    );
});

builder.Services.AddSwaggerGen(sw =>
{
    sw.SupportNonNullableReferenceTypes();
    sw.SwaggerDoc(
        "v1",
        new OpenApiInfo
        {
            Title = "Sistem Informasi Akademik RPL",
            Version = "v1",
            Description = "API untuk aplikasi SIARPL_SMKDJ",
            Contact = new OpenApiContact
            {
                Name = "Dewa Permana",
                Email = "dewaprmanaptr@gmail.com",
                Url = new Uri("https://www.linkedin.com/in/dewa-permana-807944334"),
            },
        }
    );

    sw.AddSecurityDefinition(
        "Fill Token!",
        new OpenApiSecurityScheme
        {
            In = ParameterLocation.Header,
            Name = "Authorization",
            Type = SecuritySchemeType.Http,
            Scheme = "Bearer",
        }
    );

    sw.AddSecurityRequirement(
        new OpenApiSecurityRequirement
        {
            {
                new OpenApiSecurityScheme
                {
                    Reference = new OpenApiReference
                    {
                        Type = ReferenceType.SecurityScheme,
                        Id = "Fill Token!",
                    },
                },
                Array.Empty<String>()
            },
        }
    );
});

// Mapping Registration
builder.Services.AddAutoMapper(typeof(Program));

// Scoped Service
builder.Services.AddScoped<ServiceWrapper>();

var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowWithCredentials");
app.UseStaticFiles();
app.MapControllers();

app.Run();
