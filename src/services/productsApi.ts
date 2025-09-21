// src/services/productsApi.ts

import { apiClient } from "./apiClient";




export interface Product {
  id?: string;
  name: string;
  category: string;
  price: number;
  description: string;
  features: string[];
  image: string;
  inStock: boolean;
  isNew: boolean;
  isPopular: boolean;
}

export const productsApi = {
  getAll: async (): Promise<Product[]> => {
    const response = await apiClient.get("/products");
    return response.data;
  },
  

  create: async (product: Product): Promise<Product> => {
    const response = await apiClient.post("/products", product);
    return response.data;
  },

  update: async (id: string, product: Product): Promise<Product> => {
    const response = await apiClient.put(`/products/${id}`, product);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/products/${id}`);
  },
};
