using AutoMaster.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace AutoMaster.Infrastructure.Data;

public static class AutoMasterContextSeed
{
    public static async Task SeedAsync(AutoMasterContext context)
    {
        if (await context.Mechanics.AnyAsync())
        {
            return;
        }

        var mechanics = new[]
        {
            new Mechanic { Name = "Бахром Рустамов", Phone = "+992 93 111 2233", Spec = "Двигатель", Level = "Expert", Salary = 3500, Orders = 47, Rating = 4.9m, Revenue = 68000 },
            new Mechanic { Name = "Фаррух Назаров", Phone = "+992 93 222 3344", Spec = "Подвеска", Level = "Senior", Salary = 2800, Orders = 38, Rating = 4.7m, Revenue = 52000 },
            new Mechanic { Name = "Саломат Джалилова", Phone = "+992 93 333 4455", Spec = "Электрика", Level = "Middle", Salary = 2200, Orders = 29, Rating = 4.5m, Revenue = 38000 },
            new Mechanic { Name = "Хасан Мирзоев", Phone = "+992 93 444 5566", Spec = "Кузов", Level = "Senior", Salary = 3000, Orders = 33, Rating = 4.6m, Revenue = 45000 },
        };

        await context.Mechanics.AddRangeAsync(mechanics);

        var customers = new[]
        {
            new Customer { Name = "Алишер Назаров", Phone = "+992 93 500 1122", Email = "alisher@mail.tj", Car = "Toyota Camry 2020", Plate = "0123 TJ 1234", Status = "VIP", Points = 850, TotalPaid = 18500, LastVisit = DateTime.UtcNow.AddDays(-14), Note = "Любит Бахрома" },
            new Customer { Name = "Зарина Каримова", Phone = "+992 93 500 2233", Email = "", Car = "Chevrolet Spark 2019", Plate = "0456 TJ 5678", Status = "Regular", Points = 320, TotalPaid = 7200, LastVisit = DateTime.UtcNow.AddDays(-22) },
            new Customer { Name = "Тимур Рашидов", Phone = "+992 93 500 3344", Email = "", Car = "BMW 320i 2018", Plate = "0789 TJ 9012", Status = "VIP", Points = 1240, TotalPaid = 31000, LastVisit = DateTime.UtcNow.AddDays(-10), Note = "Корпоративный" },
        };

        await context.Customers.AddRangeAsync(customers);

        var parts = new[]
        {
            new Part { Name = "Масляный фильтр", Sku = "OIL-F-001", Category = "Фильтры", Qty = 48, MinQty = 10, Cost = 12, Price = 25 },
            new Part { Name = "Тормозные колодки передние", Sku = "BRK-P-001", Category = "Тормоза", Qty = 6, MinQty = 5, Cost = 85, Price = 160 },
        };

        await context.Parts.AddRangeAsync(parts);

        await context.SaveChangesAsync();
    }
}
