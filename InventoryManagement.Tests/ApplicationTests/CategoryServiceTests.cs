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

public class CategoryServiceTests
{
    private readonly Mock<IRepository<Category>> _mockCategoryRepository;
    private readonly IMapper _mapper;
    private readonly CategoryService _categoryService;

    public CategoryServiceTests()
    {
        _mockCategoryRepository = new Mock<IRepository<Category>>();
        
        var config = new MapperConfiguration(cfg =>
        {
            cfg.AddProfile<MappingProfile>();
        });
        _mapper = config.CreateMapper();

        _categoryService = new CategoryService(_mockCategoryRepository.Object, _mapper);
    }

    [Fact]
    public async Task GetAllAsync_ReturnsAllCategories()
    {
        // Arrange
        var categories = new List<Category>
        {
            new Category { Id = 1, Name = "Electronics" },
            new Category { Id = 2, Name = "Furniture" },
            new Category { Id = 3, Name = "Stationery" }
        };

        _mockCategoryRepository
            .Setup(repo => repo.GetAllAsync())
            .ReturnsAsync(categories);

        // Act
        var result = await _categoryService.GetAllAsync();

        // Assert
        result.Should().NotBeNull();
        result.Should().HaveCount(3);
    }

    [Fact]
    public async Task CreateAsync_ValidCategory_ReturnsCreatedCategory()
    {
        // Arrange
        var createDto = new CreateCategoryDto
        {
            Name = "New Category",
            Description = "Test description"
        };

        _mockCategoryRepository
            .Setup(repo => repo.AddAsync(It.IsAny<Category>()))
            .ReturnsAsync((Category c) => { c.Id = 1; return c; });

        // Act
        var result = await _categoryService.CreateAsync(createDto);

        // Assert
        result.Should().NotBeNull();
        result.Name.Should().Be(createDto.Name);
        result.Description.Should().Be(createDto.Description);
    }

    [Fact]
    public async Task GetSubCategoriesAsync_ReturnsOnlySubCategories()
    {
        // Arrange
        var parentId = 1;
        var subCategories = new List<Category>
        {
            new Category { Id = 2, Name = "Laptops", ParentCategoryId = parentId },
            new Category { Id = 3, Name = "Desktops", ParentCategoryId = parentId }
        };

        _mockCategoryRepository
            .Setup(repo => repo.FindAsync(It.IsAny<System.Linq.Expressions.Expression<System.Func<Category, bool>>>()))
            .ReturnsAsync(subCategories);

        // Act
        var result = await _categoryService.GetSubCategoriesAsync(parentId);

        // Assert
        result.Should().NotBeNull();
        result.Should().HaveCount(2);
    }
}
