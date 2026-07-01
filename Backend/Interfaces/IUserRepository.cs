using Backend.Entities;

namespace Backend.Interfaces
{
    public interface IUserRepository
    {
        Task<User?> GetUserByEmailAsync(string email);
        Task RegisterAsync(User user);

        Task<bool> EmailExistsAsync(string email);
    }
}