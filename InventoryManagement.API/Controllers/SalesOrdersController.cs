using InventoryManagement.Application.DTOs;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Shared.Models;
using Microsoft.AspNetCore.Mvc;

namespace InventoryManagement.API.Controllers;

[ApiController]
[Route("api/v1/sales-orders")]
[Produces("application/json")]
public class SalesOrdersController : ControllerBase
{
    private readonly ISalesOrderService _salesOrderService;

    public SalesOrdersController(ISalesOrderService salesOrderService)
    {
        _salesOrderService = salesOrderService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(ApiResponse<IEnumerable<SalesOrderDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IEnumerable<SalesOrderDto>>>> GetAll()
    {
        var orders = await _salesOrderService.GetAllAsync();
        return Ok(ApiResponse<IEnumerable<SalesOrderDto>>.SuccessResponse(orders));
    }

    [HttpGet("{id}")]
    [ProducesResponseType(typeof(ApiResponse<SalesOrderDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<SalesOrderDto>>> GetById(int id)
    {
        var order = await _salesOrderService.GetByIdAsync(id);
        if (order == null)
            return NotFound(ApiResponse<SalesOrderDto>.ErrorResponse("Sales order not found"));

        return Ok(ApiResponse<SalesOrderDto>.SuccessResponse(order));
    }

    [HttpPost]
    [ProducesResponseType(typeof(ApiResponse<SalesOrderDto>), StatusCodes.Status201Created)]
    public async Task<ActionResult<ApiResponse<SalesOrderDto>>> Create([FromBody] CreateSalesOrderDto dto)
    {
        var order = await _salesOrderService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = order.Id }, 
            ApiResponse<SalesOrderDto>.SuccessResponse(order, "Sales order created successfully"));
    }

    [HttpPut("{id}")]
    [ProducesResponseType(typeof(ApiResponse<SalesOrderDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<SalesOrderDto>>> Update(int id, [FromBody] UpdateSalesOrderDto dto)
    {
        var order = await _salesOrderService.UpdateAsync(id, dto);
        return Ok(ApiResponse<SalesOrderDto>.SuccessResponse(order, "Sales order updated successfully"));
    }

    [HttpPost("{id}/ship")]
    [ProducesResponseType(typeof(ApiResponse<SalesOrderDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<SalesOrderDto>>> Ship(int id)
    {
        var order = await _salesOrderService.ShipAsync(id);
        return Ok(ApiResponse<SalesOrderDto>.SuccessResponse(order, "Sales order shipped successfully"));
    }

    [HttpPost("{id}/complete")]
    [ProducesResponseType(typeof(ApiResponse<SalesOrderDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<SalesOrderDto>>> Complete(int id)
    {
        var order = await _salesOrderService.CompleteAsync(id);
        return Ok(ApiResponse<SalesOrderDto>.SuccessResponse(order, "Sales order completed successfully"));
    }

    [HttpPost("{id}/cancel")]
    [ProducesResponseType(typeof(ApiResponse<SalesOrderDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<SalesOrderDto>>> Cancel(int id)
    {
        var order = await _salesOrderService.CancelAsync(id);
        return Ok(ApiResponse<SalesOrderDto>.SuccessResponse(order, "Sales order cancelled successfully"));
    }

    [HttpDelete("{id}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Delete(int id)
    {
        await _salesOrderService.DeleteAsync(id);
        return NoContent();
    }
}
