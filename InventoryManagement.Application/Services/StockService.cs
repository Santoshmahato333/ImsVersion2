using AutoMapper;
using InventoryManagement.Application.DTOs;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Shared.Constants;

namespace InventoryManagement.Application.Services;

public class StockService : IStockService
{
    private readonly IStockRepository _stockRepository;
    private readonly IMapper _mapper;

    public StockService(IStockRepository stockRepository, IMapper mapper)
    {
        _stockRepository = stockRepository;
        _mapper = mapper;
    }

    public async Task<StockDto?> GetByIdAsync(int id)
    {
        var stock = await _stockRepository.GetByIdAsync(id);
        return stock != null ? _mapper.Map<StockDto>(stock) : null;
    }

    public async Task<IEnumerable<StockDto>> GetAllAsync()
    {
        var stocks = await _stockRepository.GetAllAsync();
        return _mapper.Map<IEnumerable<StockDto>>(stocks);
    }

    public async Task<StockDto?> GetByProductAndWarehouseAsync(int productId, int warehouseId)
    {
        var stock = await _stockRepository.GetByProductAndWarehouseAsync(productId, warehouseId);
        return stock != null ? _mapper.Map<StockDto>(stock) : null;
    }

    public async Task<IEnumerable<StockDto>> GetStocksByProductAsync(int productId)
    {
        var stocks = await _stockRepository.GetStocksByProductAsync(productId);
        return _mapper.Map<IEnumerable<StockDto>>(stocks);
    }

    public async Task<IEnumerable<StockDto>> GetStocksByWarehouseAsync(int warehouseId)
    {
        var stocks = await _stockRepository.GetStocksByWarehouseAsync(warehouseId);
        return _mapper.Map<IEnumerable<StockDto>>(stocks);
    }

    public async Task<StockDto> AddStockAsync(int productId, int warehouseId, int quantity)
    {
        if (quantity <= 0)
            throw new InvalidOperationException("Quantity must be greater than zero");

        var stock = await _stockRepository.GetByProductAndWarehouseAsync(productId, warehouseId);

        if (stock == null)
        {
            // Create new stock record
            stock = new Stock
            {
                ProductId = productId,
                WarehouseId = warehouseId,
                Quantity = quantity,
                LastRestocked = DateTime.UtcNow
            };
            await _stockRepository.AddAsync(stock);
        }
        else
        {
            // Update existing stock
            stock.Quantity += quantity;
            stock.LastRestocked = DateTime.UtcNow;
            await _stockRepository.UpdateAsync(stock);
        }

        return _mapper.Map<StockDto>(stock);
    }

    public async Task<StockDto> ReduceStockAsync(int productId, int warehouseId, int quantity)
    {
        if (quantity <= 0)
            throw new InvalidOperationException("Quantity must be greater than zero");

        var stock = await _stockRepository.GetByProductAndWarehouseAsync(productId, warehouseId);

        if (stock == null)
            throw new KeyNotFoundException(ErrorMessages.StockNotFound);

        if (stock.Quantity < quantity)
            throw new InvalidOperationException(string.Format(ErrorMessages.InsufficientStock, stock.Quantity, quantity));

        stock.Quantity -= quantity;
        await _stockRepository.UpdateAsync(stock);

        return _mapper.Map<StockDto>(stock);
    }

    public async Task TransferStockAsync(int productId, int fromWarehouseId, int toWarehouseId, int quantity)
    {
        if (quantity <= 0)
            throw new InvalidOperationException("Quantity must be greater than zero");

        // Reduce from source warehouse
        await ReduceStockAsync(productId, fromWarehouseId, quantity);

        // Add to destination warehouse
        await AddStockAsync(productId, toWarehouseId, quantity);
    }

    public async Task<int> GetTotalStockForProductAsync(int productId)
    {
        return await _stockRepository.GetTotalStockForProductAsync(productId);
    }
}
