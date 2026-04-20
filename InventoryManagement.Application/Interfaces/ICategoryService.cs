using InventoryManagement.Application.DTOs;

namespace InventoryManagement.Application.Interfaces;

public interface ICategoryService
{
    Task<CategoryDto?> GetByIdAsync(int id);
    Task<IEnumerable<CategoryDto>> GetAllAsync();
    Task<CategoryDto> CreateAsync(CreateCategoryDto dto);
    Task<CategoryDto> UpdateAsync(int id, UpdateCategoryDto dto);
    Task DeleteAsync(int id);
    Task<IEnumerable<CategoryDto>> GetSubCategoriesAsync(int parentCategoryId);
}
