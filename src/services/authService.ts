import { User } from "../types/user";
import { api_local } from "./api_local";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export const loginUser = async (credentials: LoginRequest): Promise<LoginResponse | null> => {
  try {
    const response = await api_local.post<LoginResponse>("/auth/login", credentials);
    return response.data;
  } catch (error) {
    console.error("Login failed:", error);
    return null;
  }
};
