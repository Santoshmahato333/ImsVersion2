namespace InventoryManagement.Domain.Entities;

/// <summary>
/// Represents stock levels of products in warehouses
/// </summary>
public class Stock : BaseEntity
{
    public int ProductId { get; set; }
    public int WarehouseId { get; set; }
    public int Quantity { get; set; }
    public int? ReorderPoint { get; set; }
    public int? MaxStock { get; set; }
    public DateTime? LastRestocked { get; set; }
    public string? Location { get; set; } // Aisle, Bin, Shelf location within warehouse
    
    // Navigation Properties
    public Product Product { get; set; } = null!;
    public Warehouse Warehouse { get; set; } = null!;
}
