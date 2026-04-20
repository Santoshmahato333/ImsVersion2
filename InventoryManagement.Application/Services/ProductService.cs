using AutoMapper;
using InventoryManagement.Application.DTOs;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Shared.Constants;
using InventoryManagement.Shared.Extensions;
using InventoryManagement.Shared.Models;

namespace InventoryManagement.Application.Services;

/// <summary>
/// Product service implementation
/// </summary>
public class ProductService : IProductService
{
    private readonly IProductRepository _productRepository;
    private readonly IMapper _mapper;

    public ProductService(IProductRepository productRepository, IMapper mapper)
    {
        _productRepository = productRepository;
        _mapper = mapper;
    }

    public async Task<ProductDto?> GetByIdAsync(int id)
    {
        var product = await _productRepository.GetByIdAsync(id);
        return product != null ? _mapper.Map<ProductDto>(product) : null;
    }

    public async Task<PagedResult<ProductDto>> GetAllAsync(int pageNumber, int pageSize, string? searchTerm = null)
    {
        IEnumerable<Product> products;

        if (!string.IsNullOrWhiteSpace(searchTerm))
        {
            products = await _productRepository.SearchProductsAsync(searchTerm);
        }
        else
        {
            products = await _productRepository.GetAllAsync();
        }

        var totalCount = products.Count();
        var items = products
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .ToList();

        var productDtos = _mapper.Map<List<ProductDto>>(items);

        return new PagedResult<ProductDto>(productDtos, totalCount, pageNumber, pageSize);
    }

    public async Task<ProductDto> CreateAsync(CreateProductDto dto)
    {
        // Check if SKU already exists
        var existingProduct = await _productRepository.GetBySkuAsync(dto.SKU);
        if (existingProduct != null)
            throw new InvalidOperationException(string.Format(ErrorMessages.ProductSkuExists, dto.SKU));

        var product = _mapper.Map<Product>(dto);
        await _productRepository.AddAsync(product);

        return _mapper.Map<ProductDto>(product);
    }

    public async Task<ProductDto> UpdateAsync(int id, UpdateProductDto dto)
    {
        var product = await _productRepository.GetByIdAsync(id);
        if (product == null)
            throw new KeyNotFoundException(ErrorMessages.ProductNotFound);

        _mapper.Map(dto, product);
        await _productRepository.UpdateAsync(product);

        return _mapper.Map<ProductDto>(product);
    }

    public async Task DeleteAsync(int id)
    {
        var product = await _productRepository.GetByIdAsync(id);
        if (product == null)
            throw new KeyNotFoundException(ErrorMessages.ProductNotFound);

        product.IsDeleted = true; // Soft delete
        await _productRepository.UpdateAsync(product);
    }

    public async Task<ProductDto?> GetBySkuAsync(string sku)
    {
        var product = await _productRepository.GetBySkuAsync(sku);
        return product != null ? _mapper.Map<ProductDto>(product) : null;
    }

    public async Task<IEnumerable<ProductDto>> GetByCategoryAsync(int categoryId)
    {
        var products = await _productRepository.GetProductsByCategoryAsync(categoryId);
        return _mapper.Map<IEnumerable<ProductDto>>(products);
    }

    public async Task<IEnumerable<ProductDto>> GetLowStockProductsAsync()
    {
        var products = await _productRepository.GetLowStockProductsAsync();
        return _mapper.Map<IEnumerable<ProductDto>>(products);
    }
}
