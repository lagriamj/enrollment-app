import { createContext, useContext, useEffect, useState } from "react";
import {
  login as apiLogin,
  logout as apiLogout,
  type AuthPayload,
} from "../services/authService";

interface User {
  id?: number;
  name?: string;
  email: string;
  role: "admin" | "parent";
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (data: AuthPayload) => Promise<{ user: User; token: string }>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
    }
    if (storedToken) {
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  const login = async (data: AuthPayload) => {
    try {
      const response = await apiLogin(data);
      const { user: apiUser, token: apiToken } = response;
      if (!["admin", "parent"].includes(apiUser.role)) {
        throw new Error(`Invalid role: ${apiUser.role}`);
      }
      setUser(apiUser);
      setToken(apiToken);
      localStorage.setItem("user", JSON.stringify(apiUser));
      localStorage.setItem("token", apiToken);
      return { user: apiUser, token: apiToken };
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await apiLogout();      
    } catch (error) {
      console.error("Logout failed:", error);
    }
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated: !!user && !!token,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
