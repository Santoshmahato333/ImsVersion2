namespace InventoryManagement.Domain.Entities;

/// <summary>
/// Represents an item in a sales order
/// </summary>
public class SalesOrderItem : BaseEntity
{
    public int SalesOrderId { get; set; }
    public int ProductId { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal? Discount { get; set; }
    public decimal? TaxRate { get; set; }
    public decimal TotalPrice { get; set; }
    public int? ShippedQuantity { get; set; }
    public DateTime? ShippedDate { get; set; }
    
    // Navigation Properties
    public SalesOrder SalesOrder { get; set; } = null!;
    public Product Product { get; set; } = null!;
}
