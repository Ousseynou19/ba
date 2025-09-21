// src/services/apiClient.ts
import axios from "axios";

export const apiClient = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Intercepteur pour attacher le token automatiquement
apiClient.interceptors.request.use((config) => {
  const accessToken = localStorage.getItem("accessToken"); // 👈 même clé et même storage que authApi
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});
