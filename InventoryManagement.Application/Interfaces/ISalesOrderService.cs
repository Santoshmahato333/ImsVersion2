using InventoryManagement.Application.DTOs;

namespace InventoryManagement.Application.Interfaces;

public interface ISalesOrderService
{
    Task<SalesOrderDto?> GetByIdAsync(int id);
    Task<IEnumerable<SalesOrderDto>> GetAllAsync();
    Task<SalesOrderDto> CreateAsync(CreateSalesOrderDto dto);
    Task<SalesOrderDto> UpdateAsync(int id, UpdateSalesOrderDto dto);
    Task<SalesOrderDto> ShipAsync(int id);
    Task<SalesOrderDto> CompleteAsync(int id);
    Task<SalesOrderDto> CancelAsync(int id);
    Task DeleteAsync(int id);
}
