using BunkerDeliveryAPI.Models;

namespace BunkerDeliveryAPI.Services;

public interface IDeliveryService
{
    Task<IEnumerable<Delivery>> GetDeliveriesAsync(string? vesselName = null, string? fuelType = null, DeliveryStatus? status = null);
    Task<Delivery?> GetDeliveryAsync(int id);
    Task<Delivery> CreateDeliveryAsync(Delivery delivery);
    Task UpdateDeliveryAsync(Delivery delivery);
    Task DeleteDeliveryAsync(int id);
} 