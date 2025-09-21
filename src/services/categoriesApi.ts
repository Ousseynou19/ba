// src/services/categoriesApi.ts

import { apiClient } from "./apiClient";




export interface Category {
  id: string;
  name: string;
}

export const categoriesApi = {
  getAll: async (): Promise<Category[]> => {
    const response = await apiClient.get("/categories");
    return response.data;
  },
};
