import axios from 'axios';
import { Delivery } from '../hooks/useDeliveryData';

const API_BASE_URL = 'http://localhost:5253/api';

export interface DeliveryFilters {
  status?: string;
  fuelType?: string;
  searchTerm?: string;
}

class DeliveryApi {
  private api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  async getDeliveries(filters?: DeliveryFilters): Promise<Delivery[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.status) params.append('status', filters.status);
      if (filters?.fuelType) params.append('fuelType', filters.fuelType);
      if (filters?.searchTerm) params.append('vesselName', filters.searchTerm);

      const response = await this.api.get<Delivery[]>('/delivery', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching deliveries:', error);
      throw error;
    }
  }

  async getDeliveryById(id: number): Promise<Delivery> {
    try {
      const response = await this.api.get<Delivery>(`/delivery/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching delivery ${id}:`, error);
      throw error;
    }
  }

  async createDelivery(delivery: Omit<Delivery, 'id'>): Promise<Delivery> {
    try {
      const response = await this.api.post<Delivery>('/delivery', delivery);
      return response.data;
    } catch (error) {
      console.error('Error creating delivery:', error);
      throw error;
    }
  }

  async updateDelivery(id: number, delivery: Partial<Delivery>): Promise<Delivery> {
    try {
      const response = await this.api.put<Delivery>(`/delivery/${id}`, delivery);
      return response.data;
    } catch (error) {
      console.error(`Error updating delivery ${id}:`, error);
      throw error;
    }
  }

  async deleteDelivery(id: number): Promise<void> {
    try {
      await this.api.delete(`/delivery/${id}`);
    } catch (error) {
      console.error(`Error deleting delivery ${id}:`, error);
      throw error;
    }
  }
}

export const deliveryApi = new DeliveryApi(); 