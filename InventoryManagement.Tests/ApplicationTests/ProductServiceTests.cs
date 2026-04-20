using AutoMapper;
using FluentAssertions;
using InventoryManagement.Application.DTOs;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Application.Mappings;
using InventoryManagement.Application.Services;
using InventoryManagement.Domain.Entities;
using Moq;
using Xunit;

namespace InventoryManagement.Tests.ApplicationTests;

/// <summary>
/// Unit tests for ProductService
/// </summary>
public class ProductServiceTests
{
    private readonly Mock<IProductRepository> _mockProductRepository;
    private readonly IMapper _mapper;
    private readonly ProductService _productService;

    public ProductServiceTests()
    {
        _mockProductRepository = new Mock<IProductRepository>();
        
        var config = new MapperConfiguration(cfg =>
        {
            cfg.AddProfile<MappingProfile>();
        });
        _mapper = config.CreateMapper();

        _productService = new ProductService(_mockProductRepository.Object, _mapper);
    }

    [Fact]
    public async Task GetByIdAsync_ExistingProduct_ReturnsProductDto()
    {
        // Arrange
        var productId = 1;
        var product = new Product
        {
            Id = productId,
            Name = "Test Product",
            SKU = "TEST-001",
            Price = 100.00m,
            Quantity = 50,
            CategoryId = 1,
            SupplierId = 1,
            Category = new Category { Id = 1, Name = "Test Category" },
            Supplier = new Supplier { Id = 1, Name = "Test Supplier", ContactPerson = "John", Email = "test@test.com", Phone = "123", Address = "Test" }
        };

        _mockProductRepository
            .Setup(repo => repo.GetByIdAsync(productId))
            .ReturnsAsync(product);

        // Act
        var result = await _productService.GetByIdAsync(productId);

        // Assert
        result.Should().NotBeNull();
        result!.Id.Should().Be(productId);
        result.Name.Should().Be("Test Product");
        result.SKU.Should().Be("TEST-001");
    }

    [Fact]
    public async Task GetByIdAsync_NonExistingProduct_ReturnsNull()
    {
        // Arrange
        var productId = 999;
        _mockProductRepository
            .Setup(repo => repo.GetByIdAsync(productId))
            .ReturnsAsync((Product?)null);

        // Act
        var result = await _productService.GetByIdAsync(productId);

        // Assert
        result.Should().BeNull();
    }

    [Fact]
    public async Task CreateAsync_ValidProduct_ReturnsCreatedProduct()
    {
        // Arrange
        var createDto = new CreateProductDto
        {
            Name = "New Product",
            SKU = "NEW-001",
            Description = "New product description",
            UnitPrice = 150.00m,
            Quantity = 100,
            CategoryId = 1,
            SupplierId = 1
        };

        _mockProductRepository
            .Setup(repo => repo.GetBySkuAsync(createDto.SKU))
            .ReturnsAsync((Product?)null);

        _mockProductRepository
            .Setup(repo => repo.AddAsync(It.IsAny<Product>()))
            .ReturnsAsync((Product p) => p);

        // Act
        var result = await _productService.CreateAsync(createDto);

        // Assert
        result.Should().NotBeNull();
        result.Name.Should().Be(createDto.Name);
        result.SKU.Should().Be(createDto.SKU);
        result.UnitPrice.Should().Be(createDto.UnitPrice);
    }

    [Fact]
    public async Task CreateAsync_DuplicateSKU_ThrowsInvalidOperationException()
    {
        // Arrange
        var createDto = new CreateProductDto
        {
            Name = "New Product",
            SKU = "EXISTING-001",
            UnitPrice = 150.00m,
            Quantity = 100,
            CategoryId = 1,
            SupplierId = 1
        };

        var existingProduct = new Product
        {
            Id = 1,
            SKU = "EXISTING-001",
            Name = "Existing Product",
            Price = 100,
            Quantity = 50,
            CategoryId = 1,
            SupplierId = 1,
            Category = new Category { Id = 1, Name = "Test" },
            Supplier = new Supplier { Id = 1, Name = "Test", ContactPerson = "Test", Email = "test@test.com", Phone = "123", Address = "Test" }
        };

        _mockProductRepository
            .Setup(repo => repo.GetBySkuAsync(createDto.SKU))
            .ReturnsAsync(existingProduct);

        // Act & Assert
        await Assert.ThrowsAsync<InvalidOperationException>(() => _productService.CreateAsync(createDto));
    }

    [Fact]
    public async Task DeleteAsync_ExistingProduct_MarksAsDeleted()
    {
        // Arrange
        var productId = 1;
        var product = new Product
        {
            Id = productId,
            Name = "Test Product",
            SKU = "TEST-001",
            Price = 100,
            Quantity = 50,
            CategoryId = 1,
            SupplierId = 1,
            IsDeleted = false
        };

        _mockProductRepository
            .Setup(repo => repo.GetByIdAsync(productId))
            .ReturnsAsync(product);

        _mockProductRepository
            .Setup(repo => repo.UpdateAsync(It.Is<Product>(p => p.IsDeleted == true)))
            .Returns(Task.CompletedTask);

        // Act
        await _productService.DeleteAsync(productId);

        // Assert
        _mockProductRepository.Verify(repo => repo.UpdateAsync(It.Is<Product>(p => p.IsDeleted)), Times.Once);
    }
}
