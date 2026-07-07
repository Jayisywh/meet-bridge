"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { SafeUser, TokenResponse } from "../types/auth";
import axios from "axios";

const API_BASE = "http://127.0.0.1:8000/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

interface AuthContextType {
  user: SafeUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    full_name: string,
  ) => Promise<void>;
  logout: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithGithub: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<SafeUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getCurrentUser = async () => {
      const token = localStorage.getItem("access_token");
      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        setIsLoading(true);
        const token = localStorage.getItem("access_token");
        if (!token) {
          setIsLoading(false);
          return;
        }
        const { data } = await api.get("/auth/me");
        setUser(data);
      } catch (error) {
        console.log(error);
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    getCurrentUser();
  }, []);

  const isAuthenticated = !!user && user.is_active;

  const login = async (email: string, password: string) => {
    const { data } = await api.post<TokenResponse>("/auth/login", {
      email,
      password,
    });
    localStorage.setItem("access_token", data.access_token);
    localStorage.setItem("refresh_token", data.refresh_token);
    const { data: userData } = await api.get("/auth/me");
    setUser(userData);
  };

  const register = async (
    email: string,
    password: string,
    full_name: string,
  ) => {
    await api.post("/auth/register", {
      email,
      password,
      full_name,
    });
  };

  const logout = async () => {
    const refreshToken = localStorage.getItem("refresh_token");
    try {
      if (refreshToken) {
        await api.post("/auth/logout", { refresh_token: refreshToken });
      }
    } catch (error) {
      console.log(error);
    } finally {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      setUser(null);
    }
  };

  const loginWithGoogle = async () => {
    const searchParams = new URLSearchParams(window.location.search);
    const code = searchParams.get("code");
    const state = searchParams.get("state");

    if (!code || !state) {
      try {
        const { data } = await api.get<{ auth_url: string; state: string }>(
          "auth/google/login",
        );
        window.location.href = data.auth_url;
      } catch (error) {
        console.error("Failed to get Google Auth URL:", error);
      }
      return;
    }

    try {
      const { data } = await api.post<TokenResponse>(
        "/auth/google/callback",
        null,
        {
          params: { code, state },
        },
      );
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);
      const { data: userData } = await api.get("/auth/me");
      setUser(userData);
      window.history.replaceState({}, document.title, window.location.pathname);
    } catch (error) {
      console.error("Google Authentication failed", error);
      throw error;
    }
  };

  const loginWithGithub = async () => {
    const searchParams = new URLSearchParams(window.location.search);
    const code = searchParams.get("code");
    const state = searchParams.get("state");

    if (!code || !state) {
      try {
        const { data } = await api.get<{ auth_url: string; state: string }>(
          "auth/github/login",
        );
        window.location.href = data.auth_url;
      } catch (error) {
        console.error("Failed to get Github Auth URL:", error);
      }
      return;
    }

    try {
      const { data } = await api.post<TokenResponse>(
        "/auth/github/callback",
        null,
        {
          params: { code, state },
        },
      );
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);
      const { data: userData } = await api.get("/auth/me");
      setUser(userData);
      window.history.replaceState({}, document.title, window.location.pathname);
    } catch (error) {
      console.error("Github Authentication failed", error);
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated,
    register,
    login,
    logout,
    loginWithGoogle,
    loginWithGithub,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be within the AuthProvider");
  return context;
};
