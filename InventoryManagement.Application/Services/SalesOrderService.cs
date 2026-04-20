using AutoMapper;
using InventoryManagement.Application.DTOs;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Domain.Entities;
using InventoryManagement.Domain.Enums;
using InventoryManagement.Shared.Constants;
using InventoryManagement.Shared.Extensions;

namespace InventoryManagement.Application.Services;

public class SalesOrderService : ISalesOrderService
{
    private readonly IRepository<SalesOrder> _salesOrderRepository;
    private readonly IMapper _mapper;

    public SalesOrderService(IRepository<SalesOrder> salesOrderRepository, IMapper mapper)
    {
        _salesOrderRepository = salesOrderRepository;
        _mapper = mapper;
    }

    public async Task<SalesOrderDto?> GetByIdAsync(int id)
    {
        var order = await _salesOrderRepository.GetByIdAsync(id);
        return order != null ? _mapper.Map<SalesOrderDto>(order) : null;
    }

    public async Task<IEnumerable<SalesOrderDto>> GetAllAsync()
    {
        var orders = await _salesOrderRepository.GetAllAsync();
        return _mapper.Map<IEnumerable<SalesOrderDto>>(orders);
    }

    public async Task<SalesOrderDto> CreateAsync(CreateSalesOrderDto dto)
    {
        if (dto.Items == null || !dto.Items.Any())
            throw new InvalidOperationException(ErrorMessages.EmptyOrderItems);

        var order = _mapper.Map<SalesOrder>(dto);
        order.OrderNumber = GenerateOrderNumber();
        order.OrderDate = DateTime.UtcNow;
        order.Status = OrderStatus.Draft;

        // Calculate total
        foreach (var item in order.Items)
        {
            item.TotalPrice = item.Quantity * item.UnitPrice;
        }
        order.TotalAmount = order.Items.Sum(i => i.TotalPrice);

        await _salesOrderRepository.AddAsync(order);
        return _mapper.Map<SalesOrderDto>(order);
    }

    public async Task<SalesOrderDto> UpdateAsync(int id, UpdateSalesOrderDto dto)
    {
        var order = await _salesOrderRepository.GetByIdAsync(id);
        if (order == null)
            throw new KeyNotFoundException(ErrorMessages.OrderNotFound);

        if (order.Status != OrderStatus.Draft)
            throw new InvalidOperationException(ErrorMessages.OrderAlreadyProcessed);

        _mapper.Map(dto, order);
        await _salesOrderRepository.UpdateAsync(order);

        return _mapper.Map<SalesOrderDto>(order);
    }

    public async Task<SalesOrderDto> ShipAsync(int id)
    {
        var order = await _salesOrderRepository.GetByIdAsync(id);
        if (order == null)
            throw new KeyNotFoundException(ErrorMessages.OrderNotFound);

        order.Status = OrderStatus.Shipped;
        order.ShipDate = DateTime.UtcNow;

        await _salesOrderRepository.UpdateAsync(order);
        return _mapper.Map<SalesOrderDto>(order);
    }

    public async Task<SalesOrderDto> CompleteAsync(int id)
    {
        var order = await _salesOrderRepository.GetByIdAsync(id);
        if (order == null)
            throw new KeyNotFoundException(ErrorMessages.OrderNotFound);

        order.Status = OrderStatus.Completed;
        order.DeliveryDate = DateTime.UtcNow;

        await _salesOrderRepository.UpdateAsync(order);
        return _mapper.Map<SalesOrderDto>(order);
    }

    public async Task<SalesOrderDto> CancelAsync(int id)
    {
        var order = await _salesOrderRepository.GetByIdAsync(id);
        if (order == null)
            throw new KeyNotFoundException(ErrorMessages.OrderNotFound);

        order.Status = OrderStatus.Cancelled;
        await _salesOrderRepository.UpdateAsync(order);

        return _mapper.Map<SalesOrderDto>(order);
    }

    public async Task DeleteAsync(int id)
    {
        var order = await _salesOrderRepository.GetByIdAsync(id);
        if (order == null)
            throw new KeyNotFoundException(ErrorMessages.OrderNotFound);

        order.IsDeleted = true;
        await _salesOrderRepository.UpdateAsync(order);
    }

    private string GenerateOrderNumber()
    {
        return $"SO-{DateTime.UtcNow:yyyyMMdd}-{StringExtensions.GenerateRandomString(6)}";
    }
}
