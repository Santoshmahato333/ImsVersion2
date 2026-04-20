using InventoryManagement.Application.DTOs;

namespace InventoryManagement.Application.Interfaces;

public interface IUserManagementService
{
    Task<IEnumerable<AdminUserDto>> GetAllAsync();
    Task<AdminUserDto?> GetByIdAsync(int id);
    Task<AdminUserDto> CreateAsync(CreateAdminUserDto dto);
    Task<AdminUserDto> UpdateAsync(int id, UpdateAdminUserDto dto);
    Task ActivateAsync(int id);
    Task DeactivateAsync(int id);
    Task DeleteAsync(int id);
}
