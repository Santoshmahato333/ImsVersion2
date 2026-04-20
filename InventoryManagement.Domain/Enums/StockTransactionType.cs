namespace InventoryManagement.Domain.Enums;

/// <summary>
/// Represents the type of stock transaction
/// </summary>
public enum StockTransactionType
{
    Purchase = 0,
    Sale = 1,
    Transfer = 2,
    Adjustment = 3,
    Return = 4,
    Damaged = 5
}
