using InventoryManagement.Application.DTOs;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Shared.Models;
using Microsoft.AspNetCore.Mvc;

namespace InventoryManagement.API.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
[Produces("application/json")]
public class StockController : ControllerBase
{
    private readonly IStockService _stockService;

    public StockController(IStockService stockService)
    {
        _stockService = stockService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(ApiResponse<IEnumerable<StockDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IEnumerable<StockDto>>>> GetAll()
    {
        var stocks = await _stockService.GetAllAsync();
        return Ok(ApiResponse<IEnumerable<StockDto>>.SuccessResponse(stocks));
    }

    [HttpGet("{id}")]
    [ProducesResponseType(typeof(ApiResponse<StockDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<StockDto>>> GetById(int id)
    {
        var stock = await _stockService.GetByIdAsync(id);
        if (stock == null)
            return NotFound(ApiResponse<StockDto>.ErrorResponse("Stock not found"));

        return Ok(ApiResponse<StockDto>.SuccessResponse(stock));
    }

    [HttpGet("product/{productId}")]
    [ProducesResponseType(typeof(ApiResponse<IEnumerable<StockDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IEnumerable<StockDto>>>> GetByProduct(int productId)
    {
        var stocks = await _stockService.GetStocksByProductAsync(productId);
        return Ok(ApiResponse<IEnumerable<StockDto>>.SuccessResponse(stocks));
    }

    [HttpGet("warehouse/{warehouseId}")]
    [ProducesResponseType(typeof(ApiResponse<IEnumerable<StockDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IEnumerable<StockDto>>>> GetByWarehouse(int warehouseId)
    {
        var stocks = await _stockService.GetStocksByWarehouseAsync(warehouseId);
        return Ok(ApiResponse<IEnumerable<StockDto>>.SuccessResponse(stocks));
    }

    [HttpGet("product/{productId}/total")]
    [ProducesResponseType(typeof(ApiResponse<int>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<int>>> GetTotalStock(int productId)
    {
        var total = await _stockService.GetTotalStockForProductAsync(productId);
        return Ok(ApiResponse<int>.SuccessResponse(total));
    }

    [HttpPost("add")]
    [ProducesResponseType(typeof(ApiResponse<StockDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<StockDto>>> AddStock(
        [FromQuery] int productId,
        [FromQuery] int warehouseId,
        [FromQuery] int quantity)
    {
        var stock = await _stockService.AddStockAsync(productId, warehouseId, quantity);
        return Ok(ApiResponse<StockDto>.SuccessResponse(stock, "Stock added successfully"));
    }

    [HttpPost("reduce")]
    [ProducesResponseType(typeof(ApiResponse<StockDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<StockDto>>> ReduceStock(
        [FromQuery] int productId,
        [FromQuery] int warehouseId,
        [FromQuery] int quantity)
    {
        var stock = await _stockService.ReduceStockAsync(productId, warehouseId, quantity);
        return Ok(ApiResponse<StockDto>.SuccessResponse(stock, "Stock reduced successfully"));
    }

    [HttpPost("transfer")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<string>>> TransferStock(
        [FromQuery] int productId,
        [FromQuery] int fromWarehouseId,
        [FromQuery] int toWarehouseId,
        [FromQuery] int quantity)
    {
        await _stockService.TransferStockAsync(productId, fromWarehouseId, toWarehouseId, quantity);
        return Ok(ApiResponse<string>.SuccessResponse("Stock transferred successfully"));
    }
}
