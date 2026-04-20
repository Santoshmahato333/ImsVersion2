namespace InventoryManagement.Domain.Entities;

/// <summary>
/// Represents a customer
/// </summary>
public class Customer : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string ContactPerson { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string? City { get; set; }
    public string? State { get; set; }
    public string? Country { get; set; }
    public string? PostalCode { get; set; }
    public string? TaxId { get; set; }
    public string? CompanyName { get; set; }
    public bool IsActive { get; set; } = true;
    public decimal? CreditLimit { get; set; }
    
    // Navigation Properties
    public ICollection<SalesOrder> SalesOrders { get; set; } = new List<SalesOrder>();
}
