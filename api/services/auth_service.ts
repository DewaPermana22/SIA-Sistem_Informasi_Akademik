import api from "@/libs/axios";
import { AuthRequestType, LoginResponse, UserData } from "@/types/auth.types";

export const authService = {
  login: async ({
    email,
    password,
  }: AuthRequestType): Promise<LoginResponse> => {
    try {
      const res = await api.post(
        "/auth/login",
        { email, password },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );
      return res.data;
    } catch (error: any) {
      throw error?.response?.data || new Error(error.message);
    }
  },

  checkAuth: async (token?: string): Promise<UserData> => {
    const headers: Record<string, string> = {};
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    
    const res = await api.get("/me/data", {
      headers,
    });
    return res.data;
  },


  refreshToken: async (): Promise<LoginResponse> => {
    try {
      const res = await api.post(
        "/auth/refresh",
        {},
        {
          withCredentials: true, // Refresh token di cookies
        }
      );
      return res.data;
    } catch (error: any) {
      throw error?.response?.data || new Error(error.message);
    }
  },

  logout: async (): Promise<void> => {
    try {
      await api.post(
        "/auth/logout",
        {},
        {
          withCredentials: true,
        }
      );
    } catch (error: any) {
      console.warn("Logout error:", error);
    }
  },

  validateSession: async (): Promise<UserData> => {
    const res = await api.get("/me/data", {
      withCredentials: true,
    });
    return res.data;
  },
  hasRoleAccess: (userRoleId: number, requiredRoleIds: number[]): boolean => {
    return requiredRoleIds.includes(userRoleId);
  },

  isAdmin: (userRoleId: number): boolean => userRoleId === 1,
  isGuru: (userRoleId: number): boolean => userRoleId === 2,
  isAlumni: (userRoleId: number): boolean => userRoleId === 3,
  isSiswa: (userRoleId: number): boolean => userRoleId === 4,
};
