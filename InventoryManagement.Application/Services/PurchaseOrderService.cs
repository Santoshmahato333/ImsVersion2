using AutoMapper;
using InventoryManagement.Application.DTOs;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Enums;
using InventoryManagement.Shared.Constants;
using InventoryManagement.Shared.Extensions;

namespace InventoryManagement.Application.Services;

public class PurchaseOrderService : IPurchaseOrderService
{
    private readonly IRepository<PurchaseOrder> _purchaseOrderRepository;
    private readonly IMapper _mapper;

    public PurchaseOrderService(IRepository<PurchaseOrder> purchaseOrderRepository, IMapper mapper)
    {
        _purchaseOrderRepository = purchaseOrderRepository;
        _mapper = mapper;
    }

    public async Task<PurchaseOrderDto?> GetByIdAsync(int id)
    {
        var order = await _purchaseOrderRepository.GetByIdAsync(id);
        return order != null ? _mapper.Map<PurchaseOrderDto>(order) : null;
    }

    public async Task<IEnumerable<PurchaseOrderDto>> GetAllAsync()
    {
        var orders = await _purchaseOrderRepository.GetAllAsync();
        return _mapper.Map<IEnumerable<PurchaseOrderDto>>(orders);
    }

    public async Task<PurchaseOrderDto> CreateAsync(CreatePurchaseOrderDto dto)
    {
        if (dto.Items == null || !dto.Items.Any())
            throw new InvalidOperationException(ErrorMessages.EmptyOrderItems);

        var order = _mapper.Map<PurchaseOrder>(dto);
        order.OrderNumber = GenerateOrderNumber();
        order.OrderDate = DateTime.UtcNow;
        order.Status = OrderStatus.Draft;

        // Calculate total
        foreach (var item in order.Items)
        {
            item.TotalPrice = item.Quantity * item.UnitPrice;
        }
        order.TotalAmount = order.Items.Sum(i => i.TotalPrice);

        await _purchaseOrderRepository.AddAsync(order);
        return _mapper.Map<PurchaseOrderDto>(order);
    }

    public async Task<PurchaseOrderDto> UpdateAsync(int id, UpdatePurchaseOrderDto dto)
    {
        var order = await _purchaseOrderRepository.GetByIdAsync(id);
        if (order == null)
            throw new KeyNotFoundException(ErrorMessages.OrderNotFound);

        if (order.Status != OrderStatus.Draft)
            throw new InvalidOperationException(ErrorMessages.OrderAlreadyProcessed);

        _mapper.Map(dto, order);
        await _purchaseOrderRepository.UpdateAsync(order);

        return _mapper.Map<PurchaseOrderDto>(order);
    }

    public async Task<PurchaseOrderDto> ApproveAsync(int id, string approvedBy)
    {
        var order = await _purchaseOrderRepository.GetByIdAsync(id);
        if (order == null)
            throw new KeyNotFoundException(ErrorMessages.OrderNotFound);

        order.Status = OrderStatus.Approved;
        order.ApprovedBy = approvedBy;
        order.ApprovedDate = DateTime.UtcNow;

        await _purchaseOrderRepository.UpdateAsync(order);
        return _mapper.Map<PurchaseOrderDto>(order);
    }

    public async Task<PurchaseOrderDto> CancelAsync(int id)
    {
        var order = await _purchaseOrderRepository.GetByIdAsync(id);
        if (order == null)
            throw new KeyNotFoundException(ErrorMessages.OrderNotFound);

        order.Status = OrderStatus.Cancelled;
        await _purchaseOrderRepository.UpdateAsync(order);

        return _mapper.Map<PurchaseOrderDto>(order);
    }

    public async Task DeleteAsync(int id)
    {
        var order = await _purchaseOrderRepository.GetByIdAsync(id);
        if (order == null)
            throw new KeyNotFoundException(ErrorMessages.OrderNotFound);

        order.IsDeleted = true;
        await _purchaseOrderRepository.UpdateAsync(order);
    }

    private string GenerateOrderNumber()
    {
        return $"PO-{DateTime.UtcNow:yyyyMMdd}-{StringExtensions.GenerateRandomString(6)}";
    }
}
