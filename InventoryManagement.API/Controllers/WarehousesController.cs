using InventoryManagement.Application.DTOs;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Shared.Models;
using Microsoft.AspNetCore.Mvc;

namespace InventoryManagement.API.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
[Produces("application/json")]
public class WarehousesController : ControllerBase
{
    private readonly IWarehouseService _warehouseService;

    public WarehousesController(IWarehouseService warehouseService)
    {
        _warehouseService = warehouseService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(ApiResponse<IEnumerable<WarehouseDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IEnumerable<WarehouseDto>>>> GetAll()
    {
        var warehouses = await _warehouseService.GetAllAsync();
        return Ok(ApiResponse<IEnumerable<WarehouseDto>>.SuccessResponse(warehouses));
    }

    [HttpGet("active")]
    [ProducesResponseType(typeof(ApiResponse<IEnumerable<WarehouseDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IEnumerable<WarehouseDto>>>> GetActive()
    {
        var warehouses = await _warehouseService.GetActiveWarehousesAsync();
        return Ok(ApiResponse<IEnumerable<WarehouseDto>>.SuccessResponse(warehouses));
    }

    [HttpGet("{id}")]
    [ProducesResponseType(typeof(ApiResponse<WarehouseDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponse<WarehouseDto>>> GetById(int id)
    {
        var warehouse = await _warehouseService.GetByIdAsync(id);
        if (warehouse == null)
            return NotFound(ApiResponse<WarehouseDto>.ErrorResponse("Warehouse not found"));

        return Ok(ApiResponse<WarehouseDto>.SuccessResponse(warehouse));
    }

    [HttpPost]
    [ProducesResponseType(typeof(ApiResponse<WarehouseDto>), StatusCodes.Status201Created)]
    public async Task<ActionResult<ApiResponse<WarehouseDto>>> Create([FromBody] CreateWarehouseDto dto)
    {
        var warehouse = await _warehouseService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = warehouse.Id },
            ApiResponse<WarehouseDto>.SuccessResponse(warehouse, "Warehouse created successfully"));
    }

    [HttpPut("{id}")]
    [ProducesResponseType(typeof(ApiResponse<WarehouseDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<WarehouseDto>>> Update(int id, [FromBody] UpdateWarehouseDto dto)
    {
        var warehouse = await _warehouseService.UpdateAsync(id, dto);
        return Ok(ApiResponse<WarehouseDto>.SuccessResponse(warehouse, "Warehouse updated successfully"));
    }

    [HttpDelete("{id}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Delete(int id)
    {
        await _warehouseService.DeleteAsync(id);
        return NoContent();
    }
}
