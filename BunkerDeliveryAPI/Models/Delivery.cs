namespace BunkerDeliveryAPI.Models;

public class Delivery
{
    public int Id { get; set; }
    public string VesselName { get; set; } = string.Empty;
    public string FuelType { get; set; } = string.Empty;
    public string Quantity { get; set; } = string.Empty;
    public DeliveryStatus Status { get; set; }
    public DateTime DeliveryTime { get; set; }
    public Location? CurrentLocation { get; set; }
}

public enum DeliveryStatus
{
    Scheduled,
    InProgress,
    Completed
}

public class Location
{
    public string Name { get; set; } = string.Empty;
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public LocationType Type { get; set; }
}

public enum LocationType
{
    Port,
    Sea
} 