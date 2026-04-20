# Architecture Overview

## Clean Architecture Principles

This project follows Clean Architecture (also known as Onion Architecture) principles, ensuring:
- **Separation of Concerns**: Each layer has specific responsibilities
- **Dependency Inversion**: Dependencies point inward toward domain
- **Testability**: Business logic is independent of infrastructure
- **Maintainability**: Changes in one layer don't affect others

## Layer Structure

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│     (API Controllers, Middleware)       │
├─────────────────────────────────────────┤
│        Application Layer                │
│   (Services, DTOs, Validators)         │
├─────────────────────────────────────────┤
│       Infrastructure Layer              │
│  (DbContext, Repositories, EF Core)    │
├─────────────────────────────────────────┤
│          Domain Layer                   │
│  (Entities, Enums, Business Rules)     │
└─────────────────────────────────────────┘
```

## Domain Layer (`InventoryManagement.Domain`)

**Purpose**: Core business logic and entities

**Contains**:
- **Entities**: Core business objects (Product, Order, Stock, etc.)
- **Enums**: Business enumerations (OrderStatus, UserRole)
- **Value Objects**: Immutable objects (Address)
- **Domain Events**: Business events

**Dependencies**: None (pure .NET)

**Key Principles**:
- No dependencies on other layers
- Contains only business logic
- Framework-agnostic
- Highly testable

**Example**:
```csharp
public class Product : BaseEntity
{
    public string Name { get; set; }
    public string SKU { get; set; }
    public decimal Price { get; set; }
    // Business rules and validations
}
```

---

## Application Layer (`InventoryManagement.Application`)

**Purpose**: Application business logic and use cases

**Contains**:
- **Interfaces**: Service contracts
- **Services**: Business logic implementation
- **DTOs**: Data transfer objects
- **Validators**: Input validation (FluentValidation)
- **Mappings**: AutoMapper profiles

**Dependencies**: Domain, Shared (but not Infrastructure)

**Key Principles**:
- Orchestrates domain objects
- Implements use cases
- Independent of data access details
- Contains application-specific business rules

**Example**:
```csharp
public class ProductService : IProductService
{
    public async Task<ProductDto> CreateAsync(CreateProductDto dto)
    {
        // Business logic for creating products
        // Validation, mapping, repository calls
    }
}
```

---

## Infrastructure Layer (`InventoryManagement.Infrastructure`)

**Purpose**: Data access and external dependencies

**Contains**:
- **DbContext**: Entity Framework Core context
- **Repositories**: Data access implementation
- **Configurations**: Entity configurations
- **Migrations**: Database migrations
- **Seed Data**: Initial data

**Dependencies**: Domain, Application (for interfaces)

**Key Principles**:
- Implements repository interfaces from Application
- Handles all database operations
- Contains EF Core specific code
- Manages data persistence

**Example**:
```csharp
public class ProductRepository : Repository<Product>
{
    public async Task<Product?> GetBySkuAsync(string sku)
    {
        return await _dbSet
            .Include(p => p.Category)
            .FirstOrDefaultAsync(p => p.SKU == sku);
    }
}
```

---

## Presentation Layer (`InventoryManagement.API`)

**Purpose**: HTTP API and request handling

**Contains**:
- **Controllers**: API endpoints
- **Middleware**: Exception handling, logging
- **Configuration**: DI, Swagger, etc.
- **DTOs**: API-specific models

**Dependencies**: Application, Infrastructure (for DI)

**Key Principles**:
- Thin controllers (delegate to services)
- standardized API responses
- Proper HTTP status codes
- API versioning support

**Example**:
```csharp
[ApiController]
[Route("api/v1/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IProductService _productService;
    
    [HttpGet]
    public async Task<ActionResult> GetAll()
    {
        var products = await _productService.GetAllAsync();
        return Ok(ApiResponse.SuccessResponse(products));
    }
}
```

---

## Shared Layer (`InventoryManagement.Shared`)

**Purpose**: Common utilities and helpers

**Contains**:
- **Constants**: Application constants
- **Extensions**: Extension methods
- **Utilities**: Helper classes
- **Models**: Common models (ApiResponse, PagedResult)

**Dependencies**: None

**Key Principles**:
- Reusable across all layers
- Framework utilities
- No business logic

---

## Design Patterns Used

### 1. Repository Pattern
Abstracts data access logic

```csharp
public interface IRepository<T>
{
    Task<T?> GetByIdAsync(int id);
    Task<IEnumerable<T>> GetAllAsync();
    // ...
}
```

### 2. Service Pattern
Encapsulates business logic

```csharp
public interface IProductService
{
    Task<ProductDto> CreateAsync(CreateProductDto dto);
    // ...
}
```

### 3. Dependency Injection
Promotes loose coupling

```csharp
builder.Services.AddScoped<IProductService, ProductService>();
```

### 4. DTO Pattern
Separates internal and external models

```csharp
public class ProductDto  // External
{
    public int Id { get; set; }
    public string Name { get; set; }
}

public class Product : BaseEntity  // Internal
{
    public string Name { get; set; }
    // More internal properties
}
```

### 5. Factory Pattern
For creating complex objects (e.g., order number generation)

### 6. Strategy Pattern
For different validation strategies

---

## Data Flow

### Read Operation Flow
```
Controller → Service → Repository → DbContext → Database
              ↓
            Mapper (Entity → DTO)
              ↓
            Return DTO
```

### Write Operation Flow
```
Controller → Validator → Service → Mapper (DTO → Entity)
                          ↓
                    Repository → DbContext → Database
                          ↓
                    Audit/Logging
                          ↓
                    Return Result
```

---

## Key Features Implementation

### 1. Soft Delete
Entities have `IsDeleted` flag instead of physical deletion
```csharp
public override async Task DeleteAsync(int id)
{
    var entity = await GetByIdAsync(id);
    entity.IsDeleted = true;
    await UpdateAsync(entity);
}
```

### 2. Audit Trail
Automatic tracking of created/updated timestamps
```csharp
public abstract class BaseEntity
{
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
    public string? CreatedBy { get; set; }
    public string? UpdatedBy { get; set; }
}
```

### 3. Global Exception Handling
Middleware catches and formats exceptions
```csharp
public class ExceptionMiddleware
{
    public async Task InvokeAsync(HttpContext context)
    {
        try { await _next(context); }
        catch (Exception ex) { await HandleExceptionAsync(context, ex); }
    }
}
```

### 4. Validation
FluentValidation for input validation
```csharp
public class CreateProductValidator : AbstractValidator<CreateProductDto>
{
    public CreateProductValidator()
    {
        RuleFor(x => x.Name).NotEmpty();
        RuleFor(x => x.Price).GreaterThan(0);
    }
}
```

### 5. Pagination
Built-in pagination support
```csharp
public class PagedResult<T>
{
    public List<T> Items { get; set; }
    public int TotalPages { get; set; }
    public bool HasNextPage { get; set; }
}
```

---

## Testing Strategy

### Unit Tests
- Test services in isolation
- Mock dependencies
- Fast execution

```csharp
[Fact]
public async Task CreateAsync_ValidProduct_ReturnsProduct()
{
    // Arrange
    var mockRepo = new Mock<IProductRepository>();
    var service = new ProductService(mockRepo.Object);
    
    // Act
    var result = await service.CreateAsync(dto);
    
    // Assert
    Assert.NotNull(result);
}
```

### Integration Tests
- Test API endpoints
- Use in-memory database
- Test full request/response cycle

---

## Benefits of This Architecture

1. **Testability**: Easy to unit test with mocked dependencies
2. **Maintainability**: Clear separation makes changes easier
3. **Scalability**: Can swap implementations without affecting other layers
4. **Flexibility**: Easy to add new features
5. **Independence**: Business logic independent of framework
6. **Reusability**: Services can be reused in different contexts
7. **Clear Boundaries**: Each layer has well-defined responsibilities

---

## SOLID Principles Applied

- **S**ingle Responsibility: Each class has one reason to change
- **O**pen/Closed: Open for extension, closed for modification
- **L**iskov Substitution: Interfaces can be substituted
- **I**nterface Segregation: Small, focused interfaces
- **D**ependency Inversion: Depend on abstractions, not concretions

---

For more details on implementation, see the code comments and README files.
