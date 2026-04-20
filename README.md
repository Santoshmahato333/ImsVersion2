# Inventory Management System

A professional, production-ready Inventory Management System built with .NET 7, following Clean Architecture principles and industry best practices.

## Features

- **Product Management**: Full CRUD operations for products with SKU tracking
- **Category Management**: Organize products into hierarchical categories
- **Supplier Management**: Track and manage supplier information
- **Warehouse Management**: Multiple warehouse support with location tracking
- **Stock Management**: Real-time stock tracking across warehouses with transfer capabilities
- **Purchase Orders**: Complete purchase order lifecycle management
- **Sales Orders**: Sales order processing with customer management
- **Inventory Reports**: Low stock alerts, stock valuation, and comprehensive reporting
- **User Management**: Role-based access control (Admin, Manager, Staff)
- **Audit Trail**: Complete audit logging for critical operations
- **Search & Filtering**: Advanced search capabilities across all entities
- **API Versioning**: Versioned REST API (v1)
- **Swagger Documentation**: Interactive API documentation

## Architecture

This project follows **Clean Architecture** principles with clear separation of concerns:

```
├── Domain Layer         (Entities, Enums, Domain Events)
├── Application Layer    (Business Logic, Services, Validators)
├── Infrastructure Layer (Data Access, Repositories, EF Core)
├── API Layer           (Controllers, DTOs, Middleware)
├── Shared Layer        (Common Utilities, Constants, Extensions)
└── Tests Layer         (Unit & Integration Tests)
```

## Technology Stack

- **.NET 7** - Framework
- **Entity Framework Core** - ORM
- **SQL Server / SQLite** - Database
- **AutoMapper** - Object mapping
- **FluentValidation** - Validation
- **Serilog** - Logging
- **Swagger / OpenAPI** - API Documentation
- **xUnit** - Testing framework
- **Moq** - Mocking framework

## Getting Started

### Prerequisites

- .NET 7 SDK or later
- SQL Server 2019+ or SQLite
- Visual Studio 2022 / VS Code / Rider

### Installation

1. Clone the repository
2. Update connection string in `appsettings.json`
3. Run migrations: `dotnet ef database update --project InventoryManagement.Infrastructure --startup-project InventoryManagement.API`
4. Run the application: `dotnet run --project InventoryManagement.API`
5. Navigate to `https://localhost:7001/swagger` for API documentation

### Database Setup

The application uses Code-First approach with automatic migrations. Sample data will be seeded on first run.

## API Endpoints

### Products
- `GET /api/v1/products` - Get all products (with pagination)
- `GET /api/v1/products/{id}` - Get product by ID
- `POST /api/v1/products` - Create new product
- `PUT /api/v1/products/{id}` - Update product
- `DELETE /api/v1/products/{id}` - Delete product

### Categories
- `GET /api/v1/categories` - Get all categories
- `POST /api/v1/categories` - Create new category

### Suppliers
- `GET /api/v1/suppliers` - Get all suppliers
- `POST /api/v1/suppliers` - Create new supplier

### Stock
- `GET /api/v1/stock` - Get stock levels
- `POST /api/v1/stock/add` - Add stock
- `POST /api/v1/stock/reduce` - Reduce stock
- `POST /api/v1/stock/transfer` - Transfer between warehouses

### Orders
- Purchase Orders: `/api/v1/purchase-orders`
- Sales Orders: `/api/v1/sales-orders`

## Testing

Run all tests:
```bash
dotnet test
```

## Project Structure

- **InventoryManagement.Domain**: Core business entities and logic
- **InventoryManagement.Application**: Application services and business rules
- **InventoryManagement.Infrastructure**: Data access and external dependencies
- **InventoryManagement.API**: REST API controllers and endpoints
- **InventoryManagement.Shared**: Shared utilities and constants
- **InventoryManagement.Tests**: Unit and integration tests

## Contributing

1. Follow SOLID principles
2. Write unit tests for new features
3. Use async/await for all data operations
4. Follow existing coding standards
5. Update documentation

## License

MIT License

## Author

Created as a professional inventory management solution following enterprise-grade best practices.
