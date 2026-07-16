import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  role: "user" | "admin";
  joinedDate: string;
}

export interface QuoteRequest {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  productNeeded: string;
  estimatedQuantity: number;
  message: string;
  status: "pending" | "reviewed" | "approved" | "rejected";
  date: string;
}

interface AuthContextType {
  user: User | null;
  users: User[];
  quotes: QuoteRequest[];
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (userData: Omit<User, "id" | "joinedDate">, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (updatedData: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  requestPasswordReset: (email: string) => Promise<{ success: boolean; error?: string }>;
  resetPassword: (token: string, password: string) => Promise<{ success: boolean; error?: string }>;
  updateQuoteStatus: (id: string, status: QuoteRequest["status"]) => void;
  deleteQuoteRequest: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAdminData = async () => {
    try {
      // 1. Fetch users
      const usersRes = await api.get("/api/auth/users");
      if (usersRes.data && usersRes.data.success) {
        const mappedUsers = usersRes.data.data.map((u: any) => ({
          id: String(u.id),
          name: u.fullName || "",
          email: u.email || "",
          phone: u.phone || "",
          company: u.company || "",
          address: u.address || "",
          role: (u.role || "ROLE_USER").replace("ROLE_", "").toLowerCase() as "user" | "admin",
          joinedDate: u.joinedDate || "",
        }));
        setUsers(mappedUsers);
      }

      // 2. Fetch quotes
      const quotesRes = await api.get("/api/quotes?size=100");
      if (quotesRes.data && quotesRes.data.success) {
        const content = quotesRes.data.data.content || [];
        const mappedQuotes = content.map((q: any) => ({
          id: String(q.id),
          companyName: q.companyName || "",
          contactPerson: q.fullName || "",
          email: q.email || "",
          phone: q.phone || "",
          productNeeded: q.productName || "",
          estimatedQuantity: q.targetQuantity || 0,
          message: q.message || "",
          status: (q.status || "pending").toLowerCase() as QuoteRequest["status"],
          date: q.createdAt ? q.createdAt.split("T")[0] : new Date().toISOString().split("T")[0],
        }));
        setQuotes(mappedQuotes);
      }
    } catch (e) {
      console.error("Error loading admin dashboard lists", e);
    }
  };

  // Initialize and verify session from token on mount
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("aka_token");
      const storedUser = localStorage.getItem("aka_current_user");
      
      if (token) {
        try {
          const response = await api.get("/api/auth/profile");
          if (response.data && response.data.success) {
            const backendUser = response.data.data;
            const mappedUser: User = {
              id: String(backendUser.id),
              name: backendUser.fullName || "",
              email: backendUser.email || "",
              phone: backendUser.phone || "",
              company: backendUser.company || "",
              address: backendUser.address || "",
              role: (backendUser.role || "ROLE_USER").replace("ROLE_", "").toLowerCase() as "user" | "admin",
              joinedDate: backendUser.joinedDate || "",
            };
            setUser(mappedUser);
            localStorage.setItem("aka_current_user", JSON.stringify(mappedUser));

            if (mappedUser.role === "admin") {
              await loadAdminData();
            }
          } else {
            logout();
          }
        } catch (err) {
          console.error("Session verification failed", err);
          if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            if (parsedUser.role === "admin") {
              await loadAdminData();
            }
          } else {
            logout();
          }
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  // Real backend Login
  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setLoading(true);
    try {
      const response = await api.post("/api/auth/login", { username: email, password });
      if (response.data && response.data.success) {
        const token = response.data.data.token;
        localStorage.setItem("aka_token", token);
        
        // Fetch full profile immediately
        const profileRes = await api.get("/api/auth/profile");
        const backendUser = profileRes.data.data;
        const mappedUser: User = {
          id: String(backendUser.id),
          name: backendUser.fullName || "",
          email: backendUser.email || "",
          phone: backendUser.phone || "",
          company: backendUser.company || "",
          address: backendUser.address || "",
          role: (backendUser.role || "ROLE_USER").replace("ROLE_", "").toLowerCase() as "user" | "admin",
          joinedDate: backendUser.joinedDate || "",
        };
        
        setUser(mappedUser);
        localStorage.setItem("aka_current_user", JSON.stringify(mappedUser));

        if (mappedUser.role === "admin") {
          await loadAdminData();
        }
        return { success: true };
      } else {
        return { success: false, error: response.data.message || "Invalid credentials." };
      }
    } catch (e: any) {
      const msg = e.response?.data?.message || "Invalid credentials or network connection failure.";
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  };

  // Real backend Register
  const register = async (
    userData: Omit<User, "id" | "joinedDate">,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    setLoading(true);
    try {
      const response = await api.post("/api/auth/register", {
        username: userData.email,
        email: userData.email,
        password: password,
        fullName: userData.name,
        phone: userData.phone,
        company: userData.company,
        address: userData.address
      });
      
      if (response.data && response.data.success) {
        const token = response.data.data.token;
        localStorage.setItem("aka_token", token);
        
        // Fetch full profile
        const profileRes = await api.get("/api/auth/profile");
        const backendUser = profileRes.data.data;
        const mappedUser: User = {
          id: String(backendUser.id),
          name: backendUser.fullName || "",
          email: backendUser.email || "",
          phone: backendUser.phone || "",
          company: backendUser.company || "",
          address: backendUser.address || "",
          role: (backendUser.role || "ROLE_USER").replace("ROLE_", "").toLowerCase() as "user" | "admin",
          joinedDate: backendUser.joinedDate || "",
        };

        setUser(mappedUser);
        localStorage.setItem("aka_current_user", JSON.stringify(mappedUser));

        if (mappedUser.role === "admin") {
          await loadAdminData();
        }
        return { success: true };
      } else {
        return { success: false, error: response.data.message || "Registration failed." };
      }
    } catch (e: any) {
      const msg = e.response?.data?.message || "Failed to connect to authentication server.";
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = () => {
    setUser(null);
    setUsers([]);
    setQuotes([]);
    localStorage.removeItem("aka_current_user");
    localStorage.removeItem("aka_token");
  };

  // Real profile update
  const updateProfile = async (updatedData: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: "No active user session." };
    setLoading(true);
    try {
      const response = await api.put("/api/auth/profile", {
        fullName: updatedData.name || user.name,
        phone: updatedData.phone || user.phone,
        company: updatedData.company || user.company,
        address: updatedData.address || user.address
      });

      if (response.data && response.data.success) {
        const backendUser = response.data.data;
        const mappedUser: User = {
          id: String(backendUser.id),
          name: backendUser.fullName || "",
          email: backendUser.email || "",
          phone: backendUser.phone || "",
          company: backendUser.company || "",
          address: backendUser.address || "",
          role: (backendUser.role || "ROLE_USER").replace("ROLE_", "").toLowerCase() as "user" | "admin",
          joinedDate: backendUser.joinedDate || "",
        };
        setUser(mappedUser);
        localStorage.setItem("aka_current_user", JSON.stringify(mappedUser));
        return { success: true };
      } else {
        return { success: false, error: response.data.message || "Failed to update profile." };
      }
    } catch (e: any) {
      return { success: false, error: e.response?.data?.message || "Failed to update profile information." };
    } finally {
      setLoading(false);
    }
  };

  // Real forgot password request
  const requestPasswordReset = async (email: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await api.post("/api/auth/forgot-password", { email });
      if (response.data && response.data.success) {
        const token = response.data.data;
        localStorage.setItem("aka_reset_token", token);
        return { success: true };
      } else {
        return { success: false, error: response.data.message || "No account found." };
      }
    } catch (e: any) {
      return { success: false, error: e.response?.data?.message || "Error contacting password reset service." };
    }
  };

  // Real reset password completion
  const resetPassword = async (token: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await api.post("/api/auth/reset-password", { token, newPassword: password });
      if (response.data && response.data.success) {
        localStorage.removeItem("aka_reset_token");
        return { success: true };
      } else {
        return { success: false, error: response.data.message || "Reset operation failed." };
      }
    } catch (e: any) {
      return { success: false, error: e.response?.data?.message || "Failed to reset password." };
    }
  };

  // Update RFQ Quote Status
  const updateQuoteStatus = async (id: string, status: QuoteRequest["status"]) => {
    try {
      const response = await api.put(`/api/quotes/${id}/status?status=${status.toUpperCase()}`);
      if (response.data && response.data.success) {
        await loadAdminData();
      }
    } catch (e) {
      console.error("Failed to update quote status", e);
    }
  };

  // Delete RFQ Quote Request
  const deleteQuoteRequest = async (id: string) => {
    try {
      const response = await api.delete(`/api/quotes/${id}`);
      if (response.data && response.data.success) {
        await loadAdminData();
      }
    } catch (e) {
      console.error("Failed to delete quote request", e);
      // Fallback
      const filtered = quotes.filter((q) => q.id !== id);
      setQuotes(filtered);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        quotes,
        loading,
        login,
        register,
        logout,
        updateProfile,
        requestPasswordReset,
        resetPassword,
        updateQuoteStatus,
        deleteQuoteRequest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

