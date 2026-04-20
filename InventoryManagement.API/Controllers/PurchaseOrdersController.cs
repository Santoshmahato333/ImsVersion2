using InventoryManagement.Application.DTOs;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Shared.Models;
using Microsoft.AspNetCore.Mvc;

namespace InventoryManagement.API.Controllers;

[ApiController]
[Route("api/v1/purchase-orders")]
[Produces("application/json")]
public class PurchaseOrdersController : ControllerBase
{
    private readonly IPurchaseOrderService _purchaseOrderService;

    public PurchaseOrdersController(IPurchaseOrderService purchaseOrderService)
    {
        _purchaseOrderService = purchaseOrderService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(ApiResponse<IEnumerable<PurchaseOrderDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<IEnumerable<PurchaseOrderDto>>>> GetAll()
    {
        var orders = await _purchaseOrderService.GetAllAsync();
        return Ok(ApiResponse<IEnumerable<PurchaseOrderDto>>.SuccessResponse(orders));
    }

    [HttpGet("{id}")]
    [ProducesResponseType(typeof(ApiResponse<PurchaseOrderDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<PurchaseOrderDto>>> GetById(int id)
    {
        var order = await _purchaseOrderService.GetByIdAsync(id);
        if (order == null)
            return NotFound(ApiResponse<PurchaseOrderDto>.ErrorResponse("Purchase order not found"));

        return Ok(ApiResponse<PurchaseOrderDto>.SuccessResponse(order));
    }

    [HttpPost]
    [ProducesResponseType(typeof(ApiResponse<PurchaseOrderDto>), StatusCodes.Status201Created)]
    public async Task<ActionResult<ApiResponse<PurchaseOrderDto>>> Create([FromBody] CreatePurchaseOrderDto dto)
    {
        var order = await _purchaseOrderService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = order.Id }, 
            ApiResponse<PurchaseOrderDto>.SuccessResponse(order, "Purchase order created successfully"));
    }

    [HttpPut("{id}")]
    [ProducesResponseType(typeof(ApiResponse<PurchaseOrderDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<PurchaseOrderDto>>> Update(int id, [FromBody] UpdatePurchaseOrderDto dto)
    {
        var order = await _purchaseOrderService.UpdateAsync(id, dto);
        return Ok(ApiResponse<PurchaseOrderDto>.SuccessResponse(order, "Purchase order updated successfully"));
    }

    [HttpPost("{id}/approve")]
    [ProducesResponseType(typeof(ApiResponse<PurchaseOrderDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<PurchaseOrderDto>>> Approve(int id)
    {
        var order = await _purchaseOrderService.ApproveAsync(id, "System"); // TODO: Get from auth context
        return Ok(ApiResponse<PurchaseOrderDto>.SuccessResponse(order, "Purchase order approved successfully"));
    }

    [HttpPost("{id}/cancel")]
    [ProducesResponseType(typeof(ApiResponse<PurchaseOrderDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponse<PurchaseOrderDto>>> Cancel(int id)
    {
        var order = await _purchaseOrderService.CancelAsync(id);
        return Ok(ApiResponse<PurchaseOrderDto>.SuccessResponse(order, "Purchase order cancelled successfully"));
    }

    [HttpDelete("{id}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> Delete(int id)
    {
        await _purchaseOrderService.DeleteAsync(id);
        return NoContent();
    }
}
