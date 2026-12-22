using AutoMaster.Application.Contracts;
using AutoMaster.Application.Interfaces;
using AutoMaster.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace AutoMaster.Application.Services;

public interface IOrderService
{
    Task<IReadOnlyList<OrderDto>> GetOrdersAsync(CancellationToken cancellationToken = default);
    Task<OrderDto?> GetOrderAsync(long id, CancellationToken cancellationToken = default);
    Task<OrderDto> CreateOrderAsync(CreateOrderRequest request, CancellationToken cancellationToken = default);
    Task<bool> UpdateOrderStatusAsync(long id, OrderStatus status, CancellationToken cancellationToken = default);
    Task<bool> DeleteOrderAsync(long id, CancellationToken cancellationToken = default);
}

public sealed class OrderService : IOrderService
{
    private readonly IAppDbContext _context;

    public OrderService(IAppDbContext context)
    {
        _context = context;
    }

    public async Task<IReadOnlyList<OrderDto>> GetOrdersAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Orders
            .OrderByDescending(o => o.Date)
            .Select(ToDto)
            .ToListAsync(cancellationToken);
    }

    public async Task<OrderDto?> GetOrderAsync(long id, CancellationToken cancellationToken = default)
    {
        var order = await _context.Orders.FindAsync(new object[] { id }, cancellationToken);
        return order is null ? null : ToDto(order);
    }

    public async Task<OrderDto> CreateOrderAsync(CreateOrderRequest request, CancellationToken cancellationToken = default)
    {
        var mechanic = await _context.Mechanics.FindAsync(new object[] { request.MechanicId }, cancellationToken);
        var order = new Order
        {
            ClientName = request.ClientName,
            ClientPhone = request.ClientPhone,
            Car = request.Car,
            Plate = request.Plate.ToUpperInvariant(),
            Vin = request.Vin,
            Service = request.Service,
            MechanicId = request.MechanicId,
            Mechanic = mechanic?.Name ?? string.Empty,
            Status = OrderStatus.Intake,
            Price = request.Price,
            PartsPrice = request.PartsPrice,
            Date = DateTime.UtcNow,
            Note = request.Note,
            Mileage = request.Mileage,
            Priority = request.Priority,
        };

        _context.Orders.Add(order);
        await _context.SaveChangesAsync(cancellationToken);
        return ToDto(order);
    }

    public async Task<bool> UpdateOrderStatusAsync(long id, OrderStatus status, CancellationToken cancellationToken = default)
    {
        var order = await _context.Orders.FindAsync(new object[] { id }, cancellationToken);
        if (order is null) return false;
        order.Status = status;
        await _context.SaveChangesAsync(cancellationToken);
        return true;
    }

    public async Task<bool> DeleteOrderAsync(long id, CancellationToken cancellationToken = default)
    {
        var order = await _context.Orders.FindAsync(new object[] { id }, cancellationToken);
        if (order is null) return false;
        _context.Orders.Remove(order);
        await _context.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static OrderDto ToDto(Order order)
    {
        return new OrderDto
        {
            Id = order.Id,
            ClientName = order.ClientName,
            ClientPhone = order.ClientPhone,
            Car = order.Car,
            Plate = order.Plate,
            Vin = order.Vin,
            Service = order.Service,
            MechanicId = order.MechanicId,
            Mechanic = order.Mechanic,
            Status = order.Status,
            Price = order.Price,
            PartsPrice = order.PartsPrice,
            Total = order.Total,
            Date = order.Date,
            Note = order.Note,
            Mileage = order.Mileage,
            Priority = order.Priority,
        };
    }
}
