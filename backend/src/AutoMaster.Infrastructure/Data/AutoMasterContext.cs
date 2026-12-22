using AutoMaster.Application.Interfaces;
using AutoMaster.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace AutoMaster.Infrastructure.Data;

public sealed class AutoMasterContext : DbContext, IAppDbContext
{
    public AutoMasterContext(DbContextOptions<AutoMasterContext> options) : base(options)
    {
    }

    public DbSet<Order> Orders => Set<Order>();
    public DbSet<Customer> Customers => Set<Customer>();
    public DbSet<Vehicle> Vehicles => Set<Vehicle>();
    public DbSet<Mechanic> Mechanics => Set<Mechanic>();
    public DbSet<Part> Parts => Set<Part>();
    public DbSet<Transaction> Transactions => Set<Transaction>();
    public DbSet<Booking> Bookings => Set<Booking>();
    public DbSet<Promo> Promos => Set<Promo>();
    public DbSet<Campaign> Campaigns => Set<Campaign>();
    public DbSet<Branch> Branches => Set<Branch>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Order>().Property(o => o.Status).HasConversion<string>();
        modelBuilder.Entity<Promo>().Property(p => p.Type).HasMaxLength(4);
        modelBuilder.Entity<Order>().Property(o => o.Priority).HasMaxLength(16);
        base.OnModelCreating(modelBuilder);
    }
}
