using InventoryManagement.Domain.Entities;

namespace InventoryManagement.Application.Interfaces;

public interface IStockRepository : IRepository<Stock>
{
    Task<Stock?> GetByProductAndWarehouseAsync(int productId, int warehouseId);
    Task<IEnumerable<Stock>> GetStocksByProductAsync(int productId);
    Task<IEnumerable<Stock>> GetStocksByWarehouseAsync(int warehouseId);
    Task<int> GetTotalStockForProductAsync(int productId);
}
