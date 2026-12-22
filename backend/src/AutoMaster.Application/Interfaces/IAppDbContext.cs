using AutoMaster.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace AutoMaster.Application.Interfaces;

public interface IAppDbContext
{
    DbSet<Order> Orders { get; }
    DbSet<Customer> Customers { get; }
    DbSet<Vehicle> Vehicles { get; }
    DbSet<Mechanic> Mechanics { get; }
    DbSet<Part> Parts { get; }
    DbSet<Transaction> Transactions { get; }
    DbSet<Booking> Bookings { get; }
    DbSet<Promo> Promos { get; }
    DbSet<Campaign> Campaigns { get; }
    DbSet<Branch> Branches { get; }
    DbSet<AuditLog> AuditLogs { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
