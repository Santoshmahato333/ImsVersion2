using InventoryManagement.Application.DTOs;

namespace InventoryManagement.Application.Interfaces;

public interface IStockService
{
    Task<StockDto?> GetByIdAsync(int id);
    Task<IEnumerable<StockDto>> GetAllAsync();
    Task<StockDto?> GetByProductAndWarehouseAsync(int productId, int warehouseId);
    Task<IEnumerable<StockDto>> GetStocksByProductAsync(int productId);
    Task<IEnumerable<StockDto>> GetStocksByWarehouseAsync(int warehouseId);
    Task<StockDto> AddStockAsync(int productId, int warehouseId, int quantity);
    Task<StockDto> ReduceStockAsync(int productId, int warehouseId, int quantity);
    Task TransferStockAsync(int productId, int fromWarehouseId, int toWarehouseId, int quantity);
    Task<int> GetTotalStockForProductAsync(int productId);
}
