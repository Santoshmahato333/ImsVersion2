namespace InventoryManagement.Domain.Entities;

/// <summary>
/// Represents a product in the inventory system
/// </summary>
public class Product : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string SKU { get; set; } = string.Empty;
    public string? Description { get; set; }
    public decimal Price { get; set; }
    public string? Unit { get; set; }
    public int Quantity { get; set; }
    public decimal? Weight { get; set; }
    public string? Dimensions { get; set; }
    public int? ReorderLevel { get; set; }
    public int? MaxStockLevel { get; set; }
    
    // Foreign Keys
    public int CategoryId { get; set; }
    public int SupplierId { get; set; }
    
    // Navigation Properties
    public Category Category { get; set; } = null!;
    public Supplier Supplier { get; set; } = null!;
    public ICollection<Stock> Stocks { get; set; } = new List<Stock>();
    public ICollection<PurchaseOrderItem> PurchaseOrderItems { get; set; } = new List<PurchaseOrderItem>();
    public ICollection<SalesOrderItem> SalesOrderItems { get; set; } = new List<SalesOrderItem>();
}
