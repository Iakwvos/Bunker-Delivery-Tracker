import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon, LatLngExpression, divIcon } from 'leaflet';
import { Box, Typography, Paper, useTheme, alpha } from '@mui/material';
import { useDeliveryData } from '../hooks/useDeliveryData';
import 'leaflet/dist/leaflet.css';

// Custom component to handle map focusing
const MapFocus = ({ focusLocation }: { focusLocation?: [number, number] }) => {
  const map = useMap();
  
  useEffect(() => {
    if (focusLocation) {
      map.setView(focusLocation, 8);
    }
  }, [focusLocation, map]);

  return null;
};

export const Map: React.FC = () => {
  const theme = useTheme();
  const location = useLocation();
  const { deliveries } = useDeliveryData();

  // Center on Singapore by default
  const defaultCenter: LatLngExpression = [1.3521, 103.8198];
  const defaultZoom = 3;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'InProgress':
        return theme.palette.warning.main;
      case 'Completed':
        return theme.palette.success.main;
      case 'Scheduled':
        return theme.palette.info.main;
      default:
        return theme.palette.grey[500];
    }
  };

  const createCircleMarker = (status: string) => {
    const color = getStatusColor(status);
    return divIcon({
      html: `<div style="
        background-color: ${color};
        border: 3px solid white;
        border-radius: 50%;
        width: 24px;
        height: 24px;
        box-shadow: 0 0 8px rgba(0,0,0,0.4);
      "></div>`,
      className: 'custom-marker',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
  };

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const state = location.state as { focusVessel?: { id: string, location: [number, number] } };
  const focusLocation = state?.focusVessel?.location;

  // Add detailed logging to debug vessel display
  console.log('Total deliveries:', deliveries.length);
  console.log('Deliveries with locations:', deliveries.filter(d => d.currentLocation).length);
  console.log('Deliveries without locations:', deliveries.filter(d => !d.currentLocation).length);
  
  // Log unique locations to check for overlapping coordinates
  const uniqueLocations = new Set();
  deliveries.forEach(delivery => {
    if (delivery.currentLocation) {
      const coords = `${delivery.currentLocation.latitude},${delivery.currentLocation.longitude}`;
      uniqueLocations.add(coords);
      console.log(`Vessel: ${delivery.vesselName}, Location: ${delivery.currentLocation.name}, Coords: ${coords}`);
    }
  });
  console.log('Unique location coordinates:', uniqueLocations.size);

  return (
    <Box sx={{ height: '100%', position: 'relative' }}>
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%' }}
        maxBounds={[[-90, -180], [90, 180]]}
        minZoom={2}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapFocus focusLocation={focusLocation} />
        {deliveries.map((delivery) => {
          if (!delivery.currentLocation) return null;
          
          return (
            <Marker
              key={delivery.id}
              position={[delivery.currentLocation.latitude, delivery.currentLocation.longitude]}
              icon={createCircleMarker(delivery.status)}
            >
              <Popup>
                <Paper elevation={0} sx={{ p: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', color: getStatusColor(delivery.status) }}>
                    {delivery.vesselName}
                  </Typography>
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      Location: {delivery.currentLocation.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Fuel Type: {delivery.fuelType}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Quantity: {delivery.quantity}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Status: {delivery.status}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Delivery Time: {formatDateTime(delivery.deliveryTime)}
                    </Typography>
                  </Box>
                </Paper>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </Box>
  );
}; 