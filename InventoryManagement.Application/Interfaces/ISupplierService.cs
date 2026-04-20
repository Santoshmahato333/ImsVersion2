using InventoryManagement.Application.DTOs;

namespace InventoryManagement.Application.Interfaces;

public interface ISupplierService
{
    Task<SupplierDto?> GetByIdAsync(int id);
    Task<IEnumerable<SupplierDto>> GetAllAsync();
    Task<SupplierDto> CreateAsync(CreateSupplierDto dto);
    Task<SupplierDto> UpdateAsync(int id, UpdateSupplierDto dto);
    Task DeleteAsync(int id);
    Task<IEnumerable<SupplierDto>> GetActiveSuppliersAsync();
}
