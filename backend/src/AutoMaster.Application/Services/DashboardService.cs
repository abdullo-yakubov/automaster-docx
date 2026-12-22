using AutoMaster.Application.Interfaces;
using AutoMaster.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace AutoMaster.Application.Services;

public sealed class DashboardSummary
{
    public int TotalOrders { get; set; }
    public int ActiveOrders { get; set; }
    public decimal TotalRevenue { get; set; }
    public int Customers { get; set; }
    public int LowStockParts { get; set; }
}

public interface IDashboardService
{
    Task<DashboardSummary> GetSummaryAsync(CancellationToken cancellationToken = default);
}

public sealed class DashboardService : IDashboardService
{
    private readonly IAppDbContext _context;

    public DashboardService(IAppDbContext context)
    {
        _context = context;
    }

    public async Task<DashboardSummary> GetSummaryAsync(CancellationToken cancellationToken = default)
    {
        var totalOrders = await _context.Orders.CountAsync(cancellationToken);
        var activeOrders = await _context.Orders.CountAsync(o => o.Status != OrderStatus.Completed, cancellationToken);
        var totalRevenue = await _context.Orders.Where(o => o.Status == OrderStatus.Completed).SumAsync(o => o.Total, cancellationToken);
        var customers = await _context.Customers.CountAsync(cancellationToken);
        var lowStockParts = await _context.Parts.CountAsync(p => p.Qty <= p.MinQty, cancellationToken);

        return new DashboardSummary
        {
            TotalOrders = totalOrders,
            ActiveOrders = activeOrders,
            TotalRevenue = totalRevenue,
            Customers = customers,
            LowStockParts = lowStockParts
        };
    }
}
