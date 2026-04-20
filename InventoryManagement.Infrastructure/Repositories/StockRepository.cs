using InventoryManagement.Application.Interfaces;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Infrastructure.DbContexts;
using Microsoft.EntityFrameworkCore;

namespace InventoryManagement.Infrastructure.Repositories;

public class StockRepository : Repository<Stock>, IStockRepository
{
    public StockRepository(InventoryDbContext context) : base(context)
    {
    }

    public async Task<Stock?> GetByProductAndWarehouseAsync(int productId, int warehouseId)
    {
        return await _dbSet
            .Include(s => s.Product)
            .Include(s => s.Warehouse)
            .FirstOrDefaultAsync(s => s.ProductId == productId && s.WarehouseId == warehouseId);
    }

    public async Task<IEnumerable<Stock>> GetStocksByProductAsync(int productId)
    {
        return await _dbSet
            .Where(s => s.ProductId == productId)
            .Include(s => s.Warehouse)
            .ToListAsync();
    }

    public async Task<IEnumerable<Stock>> GetStocksByWarehouseAsync(int warehouseId)
    {
        return await _dbSet
            .Where(s => s.WarehouseId == warehouseId)
            .Include(s => s.Product)
                .ThenInclude(p => p.Category)
            .ToListAsync();
    }

    public async Task<int> GetTotalStockForProductAsync(int productId)
    {
        return await _dbSet
            .Where(s => s.ProductId == productId)
            .SumAsync(s => s.Quantity);
    }
}
