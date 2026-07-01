using Backend.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Interfaces
{
    public interface IAuthService
    {
        Task<IActionResult> Login(LoginRequestDto request);

        Task<IActionResult> Register(RegisterRequestDto request);
    }
}