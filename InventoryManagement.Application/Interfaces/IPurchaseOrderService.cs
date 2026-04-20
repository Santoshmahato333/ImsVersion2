using InventoryManagement.Application.DTOs;

namespace InventoryManagement.Application.Interfaces;

public interface IPurchaseOrderService
{
    Task<PurchaseOrderDto?> GetByIdAsync(int id);
    Task<IEnumerable<PurchaseOrderDto>> GetAllAsync();
    Task<PurchaseOrderDto> CreateAsync(CreatePurchaseOrderDto dto);
    Task<PurchaseOrderDto> UpdateAsync(int id, UpdatePurchaseOrderDto dto);
    Task<PurchaseOrderDto> ApproveAsync(int id, string approvedBy);
    Task<PurchaseOrderDto> CancelAsync(int id);
    Task DeleteAsync(int id);
}
