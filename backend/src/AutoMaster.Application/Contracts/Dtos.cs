using AutoMaster.Domain.Entities;

namespace AutoMaster.Application.Contracts;

public sealed class OrderDto
{
    public long Id { get; set; }
    public string ClientName { get; set; } = string.Empty;
    public string ClientPhone { get; set; } = string.Empty;
    public string Car { get; set; } = string.Empty;
    public string Plate { get; set; } = string.Empty;
    public string Vin { get; set; } = string.Empty;
    public string Service { get; set; } = string.Empty;
    public long MechanicId { get; set; }
    public string Mechanic { get; set; } = string.Empty;
    public OrderStatus Status { get; set; }
    public decimal Price { get; set; }
    public decimal PartsPrice { get; set; }
    public decimal Total { get; set; }
    public DateTime Date { get; set; }
    public string Note { get; set; } = string.Empty;
    public int Mileage { get; set; }
    public string Priority { get; set; } = string.Empty;
}

public sealed class CreateOrderRequest
{
    public string ClientName { get; set; } = string.Empty;
    public string ClientPhone { get; set; } = string.Empty;
    public string Car { get; set; } = string.Empty;
    public string Plate { get; set; } = string.Empty;
    public string Vin { get; set; } = string.Empty;
    public string Service { get; set; } = string.Empty;
    public long MechanicId { get; set; }
    public decimal Price { get; set; }
    public decimal PartsPrice { get; set; }
    public string Note { get; set; } = string.Empty;
    public int Mileage { get; set; }
    public string Priority { get; set; } = "Normal";
}

public sealed class UpdateOrderStatusRequest
{
    public OrderStatus Status { get; set; }
}

public sealed class CustomerDto
{
    public long Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Car { get; set; } = string.Empty;
    public string Plate { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public int Points { get; set; }
    public decimal TotalPaid { get; set; }
    public DateTime LastVisit { get; set; }
    public string Note { get; set; } = string.Empty;
}

public sealed class CreateCustomerRequest
{
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Car { get; set; } = string.Empty;
    public string Plate { get; set; } = string.Empty;
    public string Status { get; set; } = "Regular";
    public string Note { get; set; } = string.Empty;
}
