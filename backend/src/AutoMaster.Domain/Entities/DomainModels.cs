namespace AutoMaster.Domain.Entities;

public enum OrderStatus
{
    Intake,
    Diagnosis,
    Estimate,
    Approved,
    InProgress,
    Waiting,
    Ready,
    Completed
}

public abstract class BaseEntity
{
    public long Id { get; set; }
}

public sealed class Order : BaseEntity
{
    public string ClientName { get; set; } = string.Empty;
    public string ClientPhone { get; set; } = string.Empty;
    public string Car { get; set; } = string.Empty;
    public string Plate { get; set; } = string.Empty;
    public string Vin { get; set; } = string.Empty;
    public string Service { get; set; } = string.Empty;
    public long MechanicId { get; set; }
    public string Mechanic { get; set; } = string.Empty;
    public OrderStatus Status { get; set; } = OrderStatus.Intake;
    public decimal Price { get; set; }
    public decimal PartsPrice { get; set; }
    public decimal Total => Price + PartsPrice;
    public DateTime Date { get; set; } = DateTime.UtcNow;
    public string Note { get; set; } = string.Empty;
    public int Mileage { get; set; }
    public string Priority { get; set; } = "Normal";
}

public sealed class Customer : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Car { get; set; } = string.Empty;
    public string Plate { get; set; } = string.Empty;
    public string Status { get; set; } = "Regular";
    public int Points { get; set; }
    public decimal TotalPaid { get; set; }
    public DateTime LastVisit { get; set; } = DateTime.UtcNow;
    public string Note { get; set; } = string.Empty;
}

public sealed class Vehicle : BaseEntity
{
    public string Make { get; set; } = string.Empty;
    public string Model { get; set; } = string.Empty;
    public int Year { get; set; }
    public string Plate { get; set; } = string.Empty;
    public string Vin { get; set; } = string.Empty;
    public int Mileage { get; set; }
    public string Owner { get; set; } = string.Empty;
    public int Visits { get; set; }
}

public sealed class Mechanic : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Spec { get; set; } = string.Empty;
    public string Level { get; set; } = string.Empty;
    public decimal Salary { get; set; }
    public int Orders { get; set; }
    public decimal Revenue { get; set; }
    public decimal Rating { get; set; }
}

public sealed class Part : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Sku { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public int Qty { get; set; }
    public int MinQty { get; set; }
    public decimal Cost { get; set; }
    public decimal Price { get; set; }
}

public sealed class Transaction : BaseEntity
{
    public string Type { get; set; } = string.Empty;
    public string Desc { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public DateTime Date { get; set; } = DateTime.UtcNow;
}

public sealed class Booking : BaseEntity
{
    public string Client { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public DateTime Date { get; set; } = DateTime.UtcNow;
    public string Time { get; set; } = string.Empty;
    public string Service { get; set; } = string.Empty;
}

public sealed class Promo : BaseEntity
{
    public string Code { get; set; } = string.Empty;
    public decimal Discount { get; set; }
    public string Type { get; set; } = "%";
    public int Used { get; set; }
    public DateTime Expires { get; set; } = DateTime.UtcNow;
}

public sealed class Campaign : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Channel { get; set; } = string.Empty;
    public int Sent { get; set; }
    public int Opened { get; set; }
    public DateTime Date { get; set; } = DateTime.UtcNow;
}

public sealed class Branch : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public int Orders { get; set; }
    public decimal Revenue { get; set; }
}

public sealed class AuditLog : BaseEntity
{
    public string User { get; set; } = string.Empty;
    public string Action { get; set; } = string.Empty;
    public string Object { get; set; } = string.Empty;
    public string Details { get; set; } = string.Empty;
    public DateTime OccurredAt { get; set; } = DateTime.UtcNow;
}
