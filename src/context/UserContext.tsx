import React, { createContext, useState, ReactNode } from "react";
import { User } from "../types/user";
import { useNavigate } from "react-router-dom";

interface UserContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  register: (userData: User) => void;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const navigate = useNavigate()

  const login = (userData: User) => {
    setUser(userData);
    navigate("/profile");  // Redirect after login
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    navigate("/");
  };

  const register = (userData: User) => {
    setUser(userData);
  };

  return (
    <UserContext.Provider value={{ user, login, logout, register }}>
      {children}
    </UserContext.Provider>
  );
};
