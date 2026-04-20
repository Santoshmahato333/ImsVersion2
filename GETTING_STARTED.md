# Getting Started with Inventory Management System

## Prerequisites

- .NET 7 SDK or later
- SQL Server 2019+ or LocalDB
- Visual Studio 2022 / VS Code / Rider
- Postman (optional, for API testing)

## Installation Steps

### 1. Clone/Download the Project

Navigate to the project directory:
```bash
cd ImsVersion2
```

### 2. Restore NuGet Packages

```bash
dotnet restore
```

### 3. Update Database Connection String

Edit `InventoryManagement.API/appsettings.json` and update the connection string if needed:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=InventoryManagementDb;Trusted_Connection=true;MultipleActiveResultSets=true"
}
```

For SQL Server Express, use:
```json
"DefaultConnection": "Server=localhost\\SQLEXPRESS;Database=InventoryManagementDb;Trusted_Connection=true;MultipleActiveResultSets=true"
```

For full SQL Server:
```json
"DefaultConnection": "Server=localhost;Database=InventoryManagementDb;User Id=your_username;Password=your_password;Trustservercertificate=true"
```

### 4. Create and Apply Database Migrations

From the solution directory:

```bash
# Add initial migration (already done, skip if migrations exist)
dotnet ef migrations add InitialCreate --project InventoryManagement.Infrastructure --startup-project InventoryManagement.API

# Apply migrations to database
dotnet ef database update --project InventoryManagement.Infrastructure --startup-project InventoryManagement.API
```

### 5. Build the Solution

```bash
dotnet build
```

### 6. Run the Application

```bash
cd InventoryManagement.API
dotnet run
```

The API will start on:
- HTTPS: https://localhost:7001
- HTTP: http://localhost:5001

### 7. Access Swagger Documentation

Open your browser and navigate to:
```
https://localhost:7001/swagger
```

## Testing the API

### Using Swagger UI

1. Navigate to https://localhost:7001/swagger
2. Expand any endpoint
3. Click "Try it out"
4. Enter required parameters
5. Click "Execute"

### Using Postman

Import the Postman collection guide from `Postman_Collection_Guide.md` and test endpoints.

### Example: Create a Product

```bash
curl -X POST "https://localhost:7001/api/v1/products" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "sku": "TEST-001",
    "description": "Test description",
    "price": 99.99,
    "quantity": 100,
    "categoryId": 1,
    "supplierId": 1,
    "reorderLevel": 10
  }'
```

## Running Tests

```bash
dotnet test
```

## Database Seeding

The application automatically seeds sample data on first run:
- 5 Categories
- 3 Suppliers
- 2 Warehouses
- 5 Products
- 2 Customers
- Stock records

## Project Structure

```
InventoryManagement.sln
├── InventoryManagement.Domain/          # Entities, Enums, Value Objects
├── InventoryManagement.Application/     # Services, DTOs, Validators
├── InventoryManagement.Infrastructure/  # DbContext, Repositories
├── InventoryManagement.API/            # Controllers, Middleware
├── InventoryManagement.Shared/         # Common utilities
└── InventoryManagement.Tests/          # Unit tests
```

## Common Issues & Solutions

### Issue: Database connection fails
**Solution**: Ensure SQL Server is running and connection string is correct

### Issue: Migration fails
**Solution**: Delete existing migrations and database, then recreate:
```bash
dotnet ef database drop --project InventoryManagement.Infrastructure --startup-project InventoryManagement.API
dotnet ef migrations remove --project InventoryManagement.Infrastructure --startup-project InventoryManagement.API
dotnet ef migrations add InitialCreate --project InventoryManagement.Infrastructure --startup-project InventoryManagement.API
dotnet ef database update --project InventoryManagement.Infrastructure --startup-project InventoryManagement.API
```

### Issue: Port already in use
**Solution**: Change ports in `launchSettings.json`

## Next Steps

1. Explore the API via Swagger
2. Test CRUD operations
3. Review the code architecture
4. Extend with your own features
5. Add authentication/authorization
6. Deploy to production

## Support

For issues or questions, refer to:
- README.md for project overview
- Code comments for implementation details
- Swagger documentation for API reference

## Development Tips

- Use async/await for all database operations
- Follow Clean Architecture principles
- Write unit tests for new features
- Use dependency injection
- Follow SOLID principles
- Document your code

Enjoy building with Inventory Management System! 🚀
