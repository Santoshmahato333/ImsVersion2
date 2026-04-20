using AutoMapper;
using InventoryManagement.Application.DTOs;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Enums;
using System.Security.Cryptography;
using System.Text;

namespace InventoryManagement.Application.Services;

public class UserManagementService : IUserManagementService
{
    private readonly IRepository<User> _userRepository;
    private readonly IMapper _mapper;

    public UserManagementService(IRepository<User> userRepository, IMapper mapper)
    {
        _userRepository = userRepository;
        _mapper = mapper;
    }

    public async Task<IEnumerable<AdminUserDto>> GetAllAsync()
    {
        var users = await _userRepository.GetAllAsync();
        return _mapper.Map<IEnumerable<AdminUserDto>>(users);
    }

    public async Task<AdminUserDto?> GetByIdAsync(int id)
    {
        var user = await _userRepository.GetByIdAsync(id);
        return user != null ? _mapper.Map<AdminUserDto>(user) : null;
    }

    public async Task<AdminUserDto> CreateAsync(CreateAdminUserDto dto)
    {
        var user = new User
        {
            Username = dto.Username,
            Email = dto.Email,
            FirstName = dto.FirstName,
            LastName = dto.LastName,
            PhoneNumber = dto.PhoneNumber,
            Role = Enum.TryParse<UserRole>(dto.Role, out var role) ? role : UserRole.Staff,
            PasswordHash = HashPassword(dto.Password),
            IsActive = true,
        };

        await _userRepository.AddAsync(user);
        return _mapper.Map<AdminUserDto>(user);
    }

    public async Task<AdminUserDto> UpdateAsync(int id, UpdateAdminUserDto dto)
    {
        var user = await _userRepository.GetByIdAsync(id);
        if (user == null)
            throw new KeyNotFoundException("User not found");

        user.Email = dto.Email;
        user.FirstName = dto.FirstName;
        user.LastName = dto.LastName;
        user.PhoneNumber = dto.PhoneNumber;
        user.Role = Enum.TryParse<UserRole>(dto.Role, out var role) ? role : UserRole.Staff;
        user.IsActive = dto.IsActive;

        await _userRepository.UpdateAsync(user);
        return _mapper.Map<AdminUserDto>(user);
    }

    public async Task ActivateAsync(int id)
    {
        var user = await _userRepository.GetByIdAsync(id);
        if (user == null) throw new KeyNotFoundException("User not found");
        user.IsActive = true;
        await _userRepository.UpdateAsync(user);
    }

    public async Task DeactivateAsync(int id)
    {
        var user = await _userRepository.GetByIdAsync(id);
        if (user == null) throw new KeyNotFoundException("User not found");
        user.IsActive = false;
        await _userRepository.UpdateAsync(user);
    }

    public async Task DeleteAsync(int id)
    {
        var user = await _userRepository.GetByIdAsync(id);
        if (user == null) throw new KeyNotFoundException("User not found");
        user.IsDeleted = true;
        await _userRepository.UpdateAsync(user);
    }

    private static string HashPassword(string password)
    {
        using var sha256 = SHA256.Create();
        var bytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
        return Convert.ToBase64String(bytes);
    }
}
