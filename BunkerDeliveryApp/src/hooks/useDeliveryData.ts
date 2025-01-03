import { useState, useEffect } from 'react';
import { deliveryApi } from '../services/api';

interface Delivery {
  id: string;
  vesselName: string;
  fuelType: string;
  quantity: number;
  status: 'InProgress' | 'Completed' | 'Scheduled';
  deliveryTime: string;
  currentLocation?: {
    latitude: number;
    longitude: number;
    name?: string;
  };
}

interface DeliveryStats {
  total: number;
  inProgress: number;
  completed: number;
  scheduled: number;
  fuelTypes: Record<string, number>;
}

export const useDeliveryData = () => {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState(true);
  const [statistics, setStatistics] = useState<DeliveryStats>({
    total: 0,
    inProgress: 0,
    completed: 0,
    scheduled: 0,
    fuelTypes: {}
  });

  const calculateStatistics = (deliveries: Delivery[]): DeliveryStats => {
    const stats = {
      total: deliveries.length,
      inProgress: 0,
      completed: 0,
      scheduled: 0,
      fuelTypes: {} as Record<string, number>
    };

    deliveries.forEach(delivery => {
      // Count by status
      switch (delivery.status) {
        case 'InProgress':
          stats.inProgress++;
          break;
        case 'Completed':
          stats.completed++;
          break;
        case 'Scheduled':
          stats.scheduled++;
          break;
      }

      // Count by fuel type
      if (delivery.fuelType) {
        stats.fuelTypes[delivery.fuelType] = (stats.fuelTypes[delivery.fuelType] || 0) + 1;
      }
    });

    return stats;
  };

  const fetchDeliveries = async () => {
    setLoading(true);
    try {
      const data = await deliveryApi.getDeliveries();
      setDeliveries(data);
      setStatistics(calculateStatistics(data));
    } catch (error) {
      console.error('Error fetching deliveries:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeliveries();
  }, []);

  return {
    deliveries,
    statistics,
    loading,
    refreshDeliveries: fetchDeliveries
  };
}; 