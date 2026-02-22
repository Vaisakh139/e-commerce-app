import axios from "axios";

// Create an Axios instance
const api = axios.create({
  baseURL: "https://fakestoreapi.com", // Replace with your backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: Add request interceptor (e.g., attach token)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // example token storage
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: Add response interceptor (handle errors globally)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error:", error);
    return Promise.reject(error);
  }
);

export default api;
