namespace InventoryManagement.Domain.Enums;

/// <summary>
/// Represents the status of an order (Purchase or Sales)
/// </summary>
public enum OrderStatus
{
    Draft = 0,
    Pending = 1,
    Approved = 2,
    Processing = 3,
    Shipped = 4,
    Delivered = 5,
    Completed = 6,
    Cancelled = 7,
    Rejected = 8,
    OnHold = 9
}
