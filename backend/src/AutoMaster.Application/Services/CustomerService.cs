using AutoMaster.Application.Contracts;
using AutoMaster.Application.Interfaces;
using AutoMaster.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace AutoMaster.Application.Services;

public interface ICustomerService
{
    Task<IReadOnlyList<CustomerDto>> GetCustomersAsync(CancellationToken cancellationToken = default);
    Task<CustomerDto?> GetCustomerAsync(long id, CancellationToken cancellationToken = default);
    Task<CustomerDto> CreateCustomerAsync(CreateCustomerRequest request, CancellationToken cancellationToken = default);
    Task<bool> DeleteCustomerAsync(long id, CancellationToken cancellationToken = default);
}

public sealed class CustomerService : ICustomerService
{
    private readonly IAppDbContext _context;

    public CustomerService(IAppDbContext context)
    {
        _context = context;
    }

    public async Task<IReadOnlyList<CustomerDto>> GetCustomersAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Customers
            .OrderBy(c => c.Name)
            .Select(c => new CustomerDto
            {
                Id = c.Id,
                Name = c.Name,
                Phone = c.Phone,
                Email = c.Email,
                Car = c.Car,
                Plate = c.Plate,
                Status = c.Status,
                Points = c.Points,
                TotalPaid = c.TotalPaid,
                LastVisit = c.LastVisit,
                Note = c.Note,
            })
            .ToListAsync(cancellationToken);
    }

    public async Task<CustomerDto?> GetCustomerAsync(long id, CancellationToken cancellationToken = default)
    {
        var c = await _context.Customers.FindAsync(new object[] { id }, cancellationToken);
        return c is null ? null : new CustomerDto
        {
            Id = c.Id,
            Name = c.Name,
            Phone = c.Phone,
            Email = c.Email,
            Car = c.Car,
            Plate = c.Plate,
            Status = c.Status,
            Points = c.Points,
            TotalPaid = c.TotalPaid,
            LastVisit = c.LastVisit,
            Note = c.Note,
        };
    }

    public async Task<CustomerDto> CreateCustomerAsync(CreateCustomerRequest request, CancellationToken cancellationToken = default)
    {
        var customer = new Customer
        {
            Name = request.Name,
            Phone = request.Phone,
            Email = request.Email,
            Car = request.Car,
            Plate = request.Plate.ToUpperInvariant(),
            Status = request.Status,
            Points = 0,
            TotalPaid = 0,
            LastVisit = DateTime.UtcNow,
            Note = request.Note,
        };
        _context.Customers.Add(customer);
        await _context.SaveChangesAsync(cancellationToken);
        return new CustomerDto
        {
            Id = customer.Id,
            Name = customer.Name,
            Phone = customer.Phone,
            Email = customer.Email,
            Car = customer.Car,
            Plate = customer.Plate,
            Status = customer.Status,
            Points = customer.Points,
            TotalPaid = customer.TotalPaid,
            LastVisit = customer.LastVisit,
            Note = customer.Note,
        };
    }

    public async Task<bool> DeleteCustomerAsync(long id, CancellationToken cancellationToken = default)
    {
        var customer = await _context.Customers.FindAsync(new object[] { id }, cancellationToken);
        if (customer is null) return false;
        _context.Customers.Remove(customer);
        await _context.SaveChangesAsync(cancellationToken);
        return true;
    }
}
