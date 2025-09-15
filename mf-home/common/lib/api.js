// lib/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:10010",
  timeout: 8000,
});

// añade Authorization si token existe en localStorage
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("authToken");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;