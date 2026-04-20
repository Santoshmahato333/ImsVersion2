namespace InventoryManagement.Shared.Constants;

/// <summary>
/// Error message constants
/// </summary>
public static class ErrorMessages
{
    // Generic
    public const string NotFound = "{0} with ID {1} not found";
    public const string AlreadyExists = "{0} already exists";
    public const string InvalidOperation = "Invalid operation: {0}";
    public const string ValidationFailed = "Validation failed";
    
    // Product
    public const string ProductNotFound = "Product not found";
    public const string ProductSkuExists = "Product with SKU {0} already exists";
    public const string InsufficientStock = "Insufficient stock. Available: {0}, Requested: {1}";
    
    // Order
    public const string OrderNotFound = "Order not found";
    public const string OrderAlreadyProcessed = "Order has already been processed";
    public const string EmptyOrderItems = "Order must contain at least one item";
    
    // User
    public const string UserNotFound = "User not found";
    public const string InvalidCredentials = "Invalid username or password";
    public const string UserAlreadyExists = "User already exists";
    
    // Stock
    public const string StockNotFound = "Stock record not found";
    public const string NegativeStock = "Stock quantity cannot be negative";
    
    // General
    public const string UnauthorizedAccess = "Unauthorized access";
    public const string InternalServerError = "An error occurred while processing your request";
}
