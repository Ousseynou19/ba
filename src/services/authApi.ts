// src/services/authApi.ts
import { apiClient } from "./apiClient";

export const authApi = {
  login: async (data: { username: string; password: string }) => {
    const response = await apiClient.post("/auth/login", data);

    if (response.data.accessToken) {
      localStorage.setItem("accessToken", response.data.accessToken);
    }

    return response.data; // { accessToken, refreshToken, user }
  },

  register: async (data: any) => {
    const response = await apiClient.post("/auth/register", data);
    return response.data;
  },



  logout: () => {
    localStorage.removeItem("accessToken");
  },

  isAuthenticated: () => {
    return !!localStorage.getItem("accessToken");
  },

  refresh: async (refreshToken: string) => {
    const response = await apiClient.post("/auth/refresh", { refreshToken });

    if (response.data.accessToken) {
      localStorage.setItem("accessToken", response.data.accessToken);
    }

    return response.data; // { accessToken, refreshToken }
  },
};
