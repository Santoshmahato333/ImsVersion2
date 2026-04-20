using InventoryManagement.Application.DTOs;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace InventoryManagement.API.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IConfiguration _configuration;
    private readonly ILogger<AuthController> _logger;

    public AuthController(IConfiguration configuration, ILogger<AuthController> logger)
    {
        _configuration = configuration;
        _logger = logger;
    }

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequestDto request)
    {
        // Demo user validation - Replace with actual database validation
        if (request.Username == "admin" && request.Password == "admin123")
        {
            var user = new UserDto
            {
                Id = 1,
                Username = "admin",
                Email = "admin@inventory.com",
                FullName = "Administrator",
                Role = "Admin",
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            };

            var token = GenerateJwtToken(user);
            var response = new LoginResponseDto
            {
                Token = token,
                RefreshToken = Guid.NewGuid().ToString(),
                User = user,
                ExpiresAt = DateTime.UtcNow.AddHours(24)
            };

            return Ok(response);
        }
        else if (request.Username == "manager" && request.Password == "manager123")
        {
            var user = new UserDto
            {
                Id = 2,
                Username = "manager",
                Email = "manager@inventory.com",
                FullName = "Manager User",
                Role = "Manager",
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            };

            var token = GenerateJwtToken(user);
            var response = new LoginResponseDto
            {
                Token = token,
                RefreshToken = Guid.NewGuid().ToString(),
                User = user,
                ExpiresAt = DateTime.UtcNow.AddHours(24)
            };

            return Ok(response);
        }
        else if (request.Username == "staff" && request.Password == "staff123")
        {
            var user = new UserDto
            {
                Id = 3,
                Username = "staff",
                Email = "staff@inventory.com",
                FullName = "Staff User",
                Role = "Staff",
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            };

            var token = GenerateJwtToken(user);
            var response = new LoginResponseDto
            {
                Token = token,
                RefreshToken = Guid.NewGuid().ToString(),
                User = user,
                ExpiresAt = DateTime.UtcNow.AddHours(24)
            };

            return Ok(response);
        }

        return Unauthorized(new { message = "Invalid username or password" });
    }

    private string GenerateJwtToken(UserDto user)
    {
        var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes("YourSuperSecretKeyForJWTTokenGenerationMustBeLongEnough123456"));
        var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.Username),
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Role, user.Role),
            new Claim("FullName", user.FullName)
        };

        var token = new JwtSecurityToken(
            issuer: "InventoryManagementAPI",
            audience: "InventoryManagementClient",
            claims: claims,
            expires: DateTime.UtcNow.AddHours(24),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
