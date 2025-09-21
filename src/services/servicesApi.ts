// src/services/servicesApi.ts

import { apiClient } from "./apiClient";




export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
  color: string;
  category: string;
  isActive: boolean;
}

export const servicesApi = {
  getAll: async (): Promise<Service[]> => {
    const response = await apiClient.get("/services");
    return response.data;
  },
  create: async (service: Service): Promise<Service> => {
    const response = await apiClient.post("/services", service);
    return response.data;
  },
  update: async (id: string, service: Service): Promise<Service> => {
    const response = await apiClient.put(`/services/${id}`, service);
    return response.data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/services/${id}`);
  },
};
