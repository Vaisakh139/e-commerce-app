import axios from "axios";

export const api_local = axios.create({
  baseURL: "http://localhost:8080/api",
});

api_local.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
