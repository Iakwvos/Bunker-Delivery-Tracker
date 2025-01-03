using Microsoft.AspNetCore.Mvc;
using BunkerDeliveryAPI.Models;
using BunkerDeliveryAPI.Services;

namespace BunkerDeliveryAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DeliveryController : ControllerBase
{
    private readonly IDeliveryService _deliveryService;
    private readonly ILogger<DeliveryController> _logger;

    public DeliveryController(IDeliveryService deliveryService, ILogger<DeliveryController> logger)
    {
        _deliveryService = deliveryService;
        _logger = logger;
    }

    /// <summary>
    /// Get all deliveries with optional filtering
    /// </summary>
    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<Delivery>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IEnumerable<Delivery>>> GetDeliveries(
        [FromQuery] string? vesselName,
        [FromQuery] string? fuelType,
        [FromQuery] DeliveryStatus? status)
    {
        try
        {
            var deliveries = await _deliveryService.GetDeliveriesAsync(vesselName, fuelType, status);
            return Ok(deliveries);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting deliveries");
            return StatusCode(500, "An error occurred while retrieving deliveries");
        }
    }

    /// <summary>
    /// Get a specific delivery by ID
    /// </summary>
    [HttpGet("{id}")]
    [ProducesResponseType(typeof(Delivery), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<Delivery>> GetDelivery(int id)
    {
        try
        {
            var delivery = await _deliveryService.GetDeliveryAsync(id);
            if (delivery == null)
            {
                return NotFound();
            }
            return Ok(delivery);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting delivery {Id}", id);
            return StatusCode(500, "An error occurred while retrieving the delivery");
        }
    }

    /// <summary>
    /// Create a new delivery
    /// </summary>
    [HttpPost]
    [ProducesResponseType(typeof(Delivery), StatusCodes.Status201Created)]
    public async Task<ActionResult<Delivery>> CreateDelivery([FromBody] Delivery delivery)
    {
        try
        {
            var createdDelivery = await _deliveryService.CreateDeliveryAsync(delivery);
            return CreatedAtAction(nameof(GetDelivery), new { id = createdDelivery.Id }, createdDelivery);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error creating delivery");
            return StatusCode(500, "An error occurred while creating the delivery");
        }
    }

    /// <summary>
    /// Update an existing delivery
    /// </summary>
    [HttpPut("{id}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> UpdateDelivery(int id, [FromBody] Delivery delivery)
    {
        try
        {
            if (id != delivery.Id)
            {
                return BadRequest("ID mismatch");
            }

            var existingDelivery = await _deliveryService.GetDeliveryAsync(id);
            if (existingDelivery == null)
            {
                return NotFound();
            }

            await _deliveryService.UpdateDeliveryAsync(delivery);
            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error updating delivery {Id}", id);
            return StatusCode(500, "An error occurred while updating the delivery");
        }
    }

    /// <summary>
    /// Delete a delivery
    /// </summary>
    [HttpDelete("{id}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> DeleteDelivery(int id)
    {
        try
        {
            var delivery = await _deliveryService.GetDeliveryAsync(id);
            if (delivery == null)
            {
                return NotFound();
            }

            await _deliveryService.DeleteDeliveryAsync(id);
            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error deleting delivery {Id}", id);
            return StatusCode(500, "An error occurred while deleting the delivery");
        }
    }
} 