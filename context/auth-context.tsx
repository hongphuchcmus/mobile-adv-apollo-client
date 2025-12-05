import { User } from "@/generated/graphql";
import { storage } from "@/services/storage";
import React, { createContext, ReactNode, useEffect, useState } from "react";

export interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  loggedIn: boolean;
  login: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  restoreToken: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const restoreToken = async () => {
    try {
      setIsLoading(true);
      const savedToken = await storage.getItem("auth_token");
      const savedUser = await storage.getItem("auth_user");

      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
        console.log("Token restored from storage");
      } else {
        console.log("No saved token found");
      }
    } catch (error) {
      console.error("Failed to restore token:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (newUser: User, newToken: string) => {
    try {
      await storage.setItem("auth_token", newToken);
      await storage.setItem("auth_user", JSON.stringify(newUser));
      setToken(newToken);
      setUser(newUser);
      console.log("Login successful - data saved");
    } catch (error) {
      console.error("Failed to save auth data:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await storage.removeItem("auth_token");
      await storage.removeItem("auth_user");
      setToken(null);
      setUser(null);
      console.log("Logout successful");
    } catch (error) {
      console.error("Failed to logout:", error);
      throw error;
    }
  };

  useEffect(() => {
    restoreToken();
  }, []);

  const value: AuthContextType = {
    user,
    token,
    loading: isLoading,
    loggedIn: !!token && !!user,
    login,
    logout,
    restoreToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
