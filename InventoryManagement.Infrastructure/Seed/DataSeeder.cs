using InventoryManagement.Domain.Entities;
using InventoryManagement.Infrastructure.DbContexts;

namespace InventoryManagement.Infrastructure.Seed;

/// <summary>
/// Seeds initial data for development and testing
/// </summary>
public static class DataSeeder
{
    public static async Task SeedAsync(InventoryDbContext context)
    {
        if (context.Categories.Any())
            return; // Already seeded

        // Seed Categories
        var categories = new List<Category>
        {
            new Category { Name = "Electronics", Description = "Electronic devices and accessories" },
            new Category { Name = "Furniture", Description = "Office and home furniture" },
            new Category { Name = "Stationery", Description = "Office supplies and stationery" },
            new Category { Name = "Computers", Description = "Computer hardware and accessories" },
            new Category { Name = "Mobile Devices", Description = "Smartphones and tablets" }
        };
        context.Categories.AddRange(categories);
        await context.SaveChangesAsync();

        // Seed Suppliers
        var suppliers = new List<Supplier>
        {
            new Supplier 
            { 
                Name = "Tech Supplies Inc.", 
                ContactPerson = "John Doe",
                Email = "contact@techsupplies.com",
                Phone = "+1-555-0101",
                Address = "123 Tech Street",
                City = "San Francisco",
                State = "CA",
                Country = "USA",
                PostalCode = "94102"
            },
            new Supplier 
            { 
                Name = "Global Electronics", 
                ContactPerson = "Jane Smith",
                Email = "info@globalelectronics.com",
                Phone = "+1-555-0102",
                Address = "456 Electronics Ave",
                City = "New York",
                State = "NY",
                Country = "USA",
                PostalCode = "10001"
            },
            new Supplier 
            { 
                Name = "Office Furniture Co.", 
                ContactPerson = "Bob Johnson",
                Email = "sales@officefurniture.com",
                Phone = "+1-555-0103",
                Address = "789 Furniture Blvd",
                City = "Chicago",
                State = "IL",
                Country = "USA",
                PostalCode = "60601"
            }
        };
        context.Suppliers.AddRange(suppliers);
        await context.SaveChangesAsync();

        // Seed Warehouses
        var warehouses = new List<Warehouse>
        {
            new Warehouse 
            { 
                Name = "Main Warehouse", 
                Location = "North District",
                Address = "100 Warehouse Way",
                City = "Los Angeles",
                State = "CA",
                Country = "USA",
                PostalCode = "90001",
                ManagerName = "Mike Wilson",
                ContactPhone = "+1-555-0201",
                Capacity = 10000
            },
            new Warehouse 
            { 
                Name = "Secondary Warehouse", 
                Location = "South District",
                Address = "200 Storage Lane",
                City = "Houston",
                State = "TX",
                Country = "USA",
                PostalCode = "77001",
                ManagerName = "Sarah Davis",
                ContactPhone = "+1-555-0202",
                Capacity = 5000
            }
        };
        context.Warehouses.AddRange(warehouses);
        await context.SaveChangesAsync();

        // Seed Products
        var products = new List<Product>
        {
            new Product 
            { 
                Name = "Laptop Dell XPS 15", 
                SKU = "DELL-XPS15-001",
                Description = "High-performance laptop",
                Price = 1299.99m,
                Quantity = 50,
                CategoryId = 4, // Computers
                SupplierId = 2, // Global Electronics
                ReorderLevel = 10,
                MaxStockLevel = 100
            },
            new Product 
            { 
                Name = "iPhone 14 Pro", 
                SKU = "APPLE-IP14P-001",
                Description = "Latest iPhone model",
                Price = 999.99m,
                Quantity = 100,
                CategoryId = 5, // Mobile Devices
                SupplierId = 2,
                ReorderLevel = 20,
                MaxStockLevel = 200
            },
            new Product 
            { 
                Name = "Office Desk", 
                SKU = "DESK-OF-001",
                Description = "Ergonomic office desk",
                Price = 299.99m,
                Quantity = 30,
                CategoryId = 2, // Furniture
                SupplierId = 3,
                ReorderLevel = 5,
                MaxStockLevel = 50
            },
            new Product 
            { 
                Name = "Wireless Mouse", 
                SKU = "MOUSE-WL-001",
                Description = "Bluetooth wireless mouse",
                Price = 29.99m,
                Quantity = 200,
                CategoryId = 4,
                SupplierId = 1,
                ReorderLevel = 50,
                MaxStockLevel = 500
            },
            new Product 
            { 
                Name = "Office Chair", 
                SKU = "CHAIR-OF-001",
                Description = "Ergonomic office chair with lumbar support",
                Price = 199.99m,
                Quantity = 40,
                CategoryId = 2,
                SupplierId = 3,
                ReorderLevel = 10,
                MaxStockLevel = 100
            }
        };
        context.Products.AddRange(products);
        await context.SaveChangesAsync();

        // Seed Customers
        var customers = new List<Customer>
        {
            new Customer 
            { 
                Name = "Acme Corporation", 
                ContactPerson = "Tom Anderson",
                Email = "tom@acmecorp.com",
                Phone = "+1-555-0301",
                Address = "300 Business Park",
                City = "Seattle",
                State = "WA",
                Country = "USA",
                PostalCode = "98101",
                CompanyName = "Acme Corporation",
                CreditLimit = 50000
            },
            new Customer 
            { 
                Name = "Tech Solutions Ltd", 
                ContactPerson = "Lisa Brown",
                Email = "lisa@techsolutions.com",
                Phone = "+1-555-0302",
                Address = "400 Innovation Drive",
                City = "Boston",
                State = "MA",
                Country = "USA",
                PostalCode = "02101",
                CompanyName = "Tech Solutions Ltd",
                CreditLimit = 75000
            }
        };
        context.Customers.AddRange(customers);
        await context.SaveChangesAsync();

        // Seed Stock
        var stocks = new List<Stock>
        {
            new Stock { ProductId = 1, WarehouseId = 1, Quantity = 30, ReorderPoint = 10 },
            new Stock { ProductId = 1, WarehouseId = 2, Quantity = 20, ReorderPoint = 10 },
            new Stock { ProductId = 2, WarehouseId = 1, Quantity = 60, ReorderPoint = 20 },
            new Stock { ProductId = 2, WarehouseId = 2, Quantity = 40, ReorderPoint = 20 },
            new Stock { ProductId = 3, WarehouseId = 1, Quantity = 20, ReorderPoint = 5 },
            new Stock { ProductId = 4, WarehouseId = 1, Quantity = 150, ReorderPoint = 50 },
            new Stock { ProductId = 5, WarehouseId = 1, Quantity = 25, ReorderPoint = 10 }
        };
        context.Stocks.AddRange(stocks);
        await context.SaveChangesAsync();
    }
}
