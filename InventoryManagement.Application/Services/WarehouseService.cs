using AutoMapper;
using InventoryManagement.Application.DTOs;
using InventoryManagement.Application.Interfaces;
using InventoryManagement.Domain.Entities;

namespace InventoryManagement.Application.Services;

public class WarehouseService : IWarehouseService
{
    private readonly IRepository<Warehouse> _warehouseRepository;
    private readonly IMapper _mapper;

    public WarehouseService(IRepository<Warehouse> warehouseRepository, IMapper mapper)
    {
        _warehouseRepository = warehouseRepository;
        _mapper = mapper;
    }

    public async Task<IEnumerable<WarehouseDto>> GetAllAsync()
    {
        var warehouses = await _warehouseRepository.GetAllAsync();
        return _mapper.Map<IEnumerable<WarehouseDto>>(warehouses);
    }

    public async Task<IEnumerable<WarehouseDto>> GetActiveWarehousesAsync()
    {
        var warehouses = await _warehouseRepository.FindAsync(w => w.IsActive);
        return _mapper.Map<IEnumerable<WarehouseDto>>(warehouses);
    }

    public async Task<WarehouseDto?> GetByIdAsync(int id)
    {
        var warehouse = await _warehouseRepository.GetByIdAsync(id);
        return warehouse != null ? _mapper.Map<WarehouseDto>(warehouse) : null;
    }

    public async Task<WarehouseDto> CreateAsync(CreateWarehouseDto dto)
    {
        var warehouse = _mapper.Map<Warehouse>(dto);
        warehouse.IsActive = true;
        await _warehouseRepository.AddAsync(warehouse);
        return _mapper.Map<WarehouseDto>(warehouse);
    }

    public async Task<WarehouseDto> UpdateAsync(int id, UpdateWarehouseDto dto)
    {
        var warehouse = await _warehouseRepository.GetByIdAsync(id);
        if (warehouse == null)
            throw new KeyNotFoundException("Warehouse not found");

        _mapper.Map(dto, warehouse);
        await _warehouseRepository.UpdateAsync(warehouse);
        return _mapper.Map<WarehouseDto>(warehouse);
    }

    public async Task DeleteAsync(int id)
    {
        var warehouse = await _warehouseRepository.GetByIdAsync(id);
        if (warehouse == null)
            throw new KeyNotFoundException("Warehouse not found");

        warehouse.IsDeleted = true;
        await _warehouseRepository.UpdateAsync(warehouse);
    }
}
