import api from "./api";
import { Product } from "../types/product";
import { api_local } from "./api_local";

// Fetch all products
export const getAllProducts = async (): Promise<Product[]> => {
  try {
    const response = await api_local.get<Product[]>("/products");
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

// Fetch single product by ID
export const getProductById = async (id: number): Promise<Product | null> => {
  try {
    const response = await api_local.get<Product>(`/product/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    return null;
  }
};

// Fetch products by category
export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  try {
    const response = await api.get<Product[]>(`/products/category/${category}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching products in category ${category}:`, error);
    return [];
  }
};
