using InventoryManagement.Application.DTOs;

namespace InventoryManagement.Application.Interfaces;

public interface IWarehouseService
{
    Task<IEnumerable<WarehouseDto>> GetAllAsync();
    Task<IEnumerable<WarehouseDto>> GetActiveWarehousesAsync();
    Task<WarehouseDto?> GetByIdAsync(int id);
    Task<WarehouseDto> CreateAsync(CreateWarehouseDto dto);
    Task<WarehouseDto> UpdateAsync(int id, UpdateWarehouseDto dto);
    Task DeleteAsync(int id);
}
