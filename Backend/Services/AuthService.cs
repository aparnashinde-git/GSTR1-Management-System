using Backend.DTOs;
using Backend.Entities;
using Backend.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUserRepository _userRepository;

        public AuthService(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        public async Task<IActionResult> Register(RegisterRequestDto request)
        {
            var emailExists = await _userRepository.EmailExistsAsync(request.Email);

            if (emailExists)
            {
                return new BadRequestObjectResult("Email already exists.");
            }

            var user = new User
            {
                FullName = request.FullName,
                Email = request.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
                Role = request.Role,
                IsActive = true,
                CreatedDate = DateTime.UtcNow
            };

            await _userRepository.RegisterAsync(user);

            return new OkObjectResult("User Registered Successfully.");
        }

        // 👇 इथे LoginRequestDto वापर
        public async Task<IActionResult> Login(LoginRequestDto request)
        {
            var user = await _userRepository.GetUserByEmailAsync(request.Email);

            if (user == null)
            {
                return new UnauthorizedObjectResult("Invalid Email or Password");
            }

            bool isPasswordValid = BCrypt.Net.BCrypt.Verify(
                request.Password,
                user.PasswordHash);

            if (!isPasswordValid)
            {
                return new UnauthorizedObjectResult("Invalid Email or Password");
            }

            return new OkObjectResult(new
            {
                user.Id,
                user.FullName,
                user.Email,
                user.Role
            });
        }
    }
}