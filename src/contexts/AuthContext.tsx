import React, { createContext, useContext, useState, useEffect } from "react";
import { decodeToken } from "../utils/jwt";
import { apiClient } from "../services/apiClient";

interface User {
  username: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  loading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      const decoded = decodeToken(accessToken);
      if (decoded) {
        setUser({
          username: decoded.sub,
          role: decoded.role,
        });
      }
    }
    setLoading(false);
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const res = await apiClient.post("/auth/login", { username, password });
      console.log("Réponse backend :", res.data);
  
      const { accessToken, refreshToken } = res.data;
  
      if (!accessToken || typeof accessToken !== "string") {
        console.error("AccessToken invalide :", accessToken);
        return false;
      }
  
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
  
      const decoded = decodeToken(accessToken);
      if (decoded) {
        setUser({
          username: decoded.sub,  // 👈 mapping correct
          role: decoded.role,     // 👈 mapping correct
        });
        return true;
      }
      return false;
    } catch (error) {
      console.error("Erreur login", error);
      return false;
    }
  };
  

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.role === "ROLE_ADMIN",
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
