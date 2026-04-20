namespace InventoryManagement.Domain.Entities;

/// <summary>
/// Represents an item in a purchase order
/// </summary>
public class PurchaseOrderItem : BaseEntity
{
    public int PurchaseOrderId { get; set; }
    public int ProductId { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal? Discount { get; set; }
    public decimal? TaxRate { get; set; }
    public decimal TotalPrice { get; set; }
    public int? ReceivedQuantity { get; set; }
    public DateTime? ReceivedDate { get; set; }
    
    // Navigation Properties
    public PurchaseOrder PurchaseOrder { get; set; } = null!;
    public Product Product { get; set; } = null!;
}
