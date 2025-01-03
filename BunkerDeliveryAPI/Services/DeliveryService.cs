using BunkerDeliveryAPI.Models;

namespace BunkerDeliveryAPI.Services;

public class DeliveryService : IDeliveryService
{
    private static readonly List<Delivery> _deliveries = new();
    private static int _nextId = 1;
    private readonly ILogger<DeliveryService> _logger;

    public DeliveryService(ILogger<DeliveryService> logger)
    {
        _logger = logger;
        if (!_deliveries.Any())
        {
            InitializeMockData();
        }
    }

    public async Task<IEnumerable<Delivery>> GetDeliveriesAsync(string? vesselName = null, string? fuelType = null, DeliveryStatus? status = null)
    {
        try
        {
            var query = _deliveries.AsQueryable();

            if (!string.IsNullOrWhiteSpace(vesselName))
            {
                query = query.Where(d => d.VesselName.Contains(vesselName, StringComparison.OrdinalIgnoreCase));
            }

            if (!string.IsNullOrWhiteSpace(fuelType))
            {
                query = query.Where(d => d.FuelType.Equals(fuelType, StringComparison.OrdinalIgnoreCase));
            }

            if (status.HasValue)
            {
                query = query.Where(d => d.Status == status.Value);
            }

            return await Task.FromResult(query.ToList());
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting deliveries");
            throw;
        }
    }

    public async Task<Delivery?> GetDeliveryAsync(int id)
    {
        try
        {
            return await Task.FromResult(_deliveries.FirstOrDefault(d => d.Id == id));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting delivery {Id}", id);
            throw;
        }
    }

    public async Task<Delivery> CreateDeliveryAsync(Delivery delivery)
    {
        try
        {
            delivery.Id = _nextId++;
            _deliveries.Add(delivery);
            return await Task.FromResult(delivery);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error creating delivery");
            throw;
        }
    }

    public async Task UpdateDeliveryAsync(Delivery delivery)
    {
        try
        {
            var index = _deliveries.FindIndex(d => d.Id == delivery.Id);
            if (index != -1)
            {
                _deliveries[index] = delivery;
            }
            await Task.CompletedTask;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error updating delivery {Id}", delivery.Id);
            throw;
        }
    }

    public async Task DeleteDeliveryAsync(int id)
    {
        try
        {
            var delivery = _deliveries.FirstOrDefault(d => d.Id == id);
            if (delivery != null)
            {
                _deliveries.Remove(delivery);
            }
            await Task.CompletedTask;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error deleting delivery {Id}", id);
            throw;
        }
    }

    private void InitializeMockData()
    {
        var ports = new[]
        {
            new Location { Name = "Port of Singapore", Latitude = 1.3521, Longitude = 103.8198, Type = LocationType.Port },
            new Location { Name = "Port of Rotterdam", Latitude = 51.9225, Longitude = 4.4792, Type = LocationType.Port },
            new Location { Name = "Port of Shanghai", Latitude = 31.2304, Longitude = 121.4737, Type = LocationType.Port },
            new Location { Name = "Port of Los Angeles", Latitude = 33.7288, Longitude = -118.2620, Type = LocationType.Port },
            new Location { Name = "Port of Dubai", Latitude = 25.2048, Longitude = 55.2708, Type = LocationType.Port },
            new Location { Name = "Port of Hamburg", Latitude = 53.5511, Longitude = 9.9937, Type = LocationType.Port },
            new Location { Name = "Port of Santos", Latitude = -23.9619, Longitude = -46.3042, Type = LocationType.Port },
            new Location { Name = "Port of Mumbai", Latitude = 18.9220, Longitude = 72.8347, Type = LocationType.Port }
        };

        var seaRoutes = new[]
        {
            new Location { Name = "South China Sea", Latitude = 15.5, Longitude = 114.5, Type = LocationType.Sea },
            new Location { Name = "Mediterranean Sea", Latitude = 35.5, Longitude = 18.5, Type = LocationType.Sea },
            new Location { Name = "North Atlantic", Latitude = 40.7, Longitude = -30.0, Type = LocationType.Sea },
            new Location { Name = "Indian Ocean", Latitude = -3.2, Longitude = 73.5, Type = LocationType.Sea },
            new Location { Name = "Pacific Ocean", Latitude = 25.0, Longitude = -160.0, Type = LocationType.Sea },
            new Location { Name = "Arabian Sea", Latitude = 19.0, Longitude = 67.0, Type = LocationType.Sea }
        };

        var random = new Random();
        var usedPortLocations = new HashSet<string>();
        var usedSeaLocations = new HashSet<string>();

        var fuelTypes = new[] { "MGO", "VLSFO", "HSFO", "ULSFO" };
        var quantities = new[] { "500 MT", "750 MT", "1000 MT", "1500 MT", "2000 MT" };
        var vesselNames = new[]
        {
            "Ocean Pioneer", "Pacific Voyager", "Atlantic Explorer",
            "Nordic Star", "Asian Glory", "Mediterranean Spirit",
            "Global Venture", "Coastal Navigator", "Sea Horizon",
            "Maritime Legend", "Eastern Dawn", "Western Pride",
            "Southern Cross", "Northern Light", "Royal Carrier"
        };

        var now = DateTime.Now;

        for (int i = 0; i < vesselNames.Length; i++)
        {
            var status = (DeliveryStatus)random.Next(3);
            Location baseLocation;
            
            if (status == DeliveryStatus.InProgress)
            {
                // Select a sea location for in-progress deliveries
                var availableSeaLocations = seaRoutes.Where(l => !usedSeaLocations.Contains(l.Name)).ToList();
                if (!availableSeaLocations.Any())
                {
                    usedSeaLocations.Clear();
                    availableSeaLocations = seaRoutes.ToList();
                }
                baseLocation = availableSeaLocations[random.Next(availableSeaLocations.Count)];
                usedSeaLocations.Add(baseLocation.Name);
            }
            else
            {
                // Select a port location for completed and scheduled deliveries
                var availablePortLocations = ports.Where(l => !usedPortLocations.Contains(l.Name)).ToList();
                if (!availablePortLocations.Any())
                {
                    usedPortLocations.Clear();
                    availablePortLocations = ports.ToList();
                }
                baseLocation = availablePortLocations[random.Next(availablePortLocations.Count)];
                usedPortLocations.Add(baseLocation.Name);
            }

            // Add small random offset to prevent exact overlaps
            var offsetLat = (random.NextDouble() - 0.5) * 0.5; // ±0.25 degree
            var offsetLon = (random.NextDouble() - 0.5) * 0.5;

            var location = new Location
            {
                Name = baseLocation.Name,
                Type = baseLocation.Type,
                Latitude = baseLocation.Latitude + offsetLat,
                Longitude = baseLocation.Longitude + offsetLon
            };

            var delivery = new Delivery
            {
                Id = _nextId++,
                VesselName = vesselNames[i],
                FuelType = fuelTypes[random.Next(fuelTypes.Length)],
                Quantity = quantities[random.Next(quantities.Length)],
                Status = status,
                DeliveryTime = status switch
                {
                    DeliveryStatus.Completed => now.AddHours(-random.Next(1, 24)),
                    DeliveryStatus.InProgress => now.AddHours(random.Next(1, 6)),
                    _ => now.AddHours(random.Next(6, 72))
                },
                CurrentLocation = location
            };

            _deliveries.Add(delivery);
        }
    }
} 