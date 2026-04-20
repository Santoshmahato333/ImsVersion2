namespace InventoryManagement.Application.DTOs;

/// <summary>
/// Product Data Transfer Objects
/// </summary>
public class ProductDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string SKU { get; set; } = string.Empty;
    public string? Description { get; set; }
    public decimal UnitPrice { get; set; }
    public string? Unit { get; set; }
    public int Quantity { get; set; }
    public int CategoryId { get; set; }
    public string? CategoryName { get; set; }
    public int SupplierId { get; set; }
    public string? SupplierName { get; set; }
    public int? ReorderLevel { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class CreateProductDto
{
    public string Name { get; set; } = string.Empty;
    public string SKU { get; set; } = string.Empty;
    public string? Description { get; set; }
    public decimal UnitPrice { get; set; }
    public string? Unit { get; set; }
    public int Quantity { get; set; }
    public int CategoryId { get; set; }
    public int SupplierId { get; set; }
    public int? ReorderLevel { get; set; }
    public int? MaxStockLevel { get; set; }
}

public class UpdateProductDto
{
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public decimal UnitPrice { get; set; }
    public string? Unit { get; set; }
    public int CategoryId { get; set; }
    public int SupplierId { get; set; }
    public int? ReorderLevel { get; set; }
    public int? MaxStockLevel { get; set; }
}
