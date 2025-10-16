"use client";
import { authService } from "@/application/services/auth_service";
import { getRedirectPathBasedOnRole } from "@/libs/utils/get_redirect_path";
import { AuthRequestType } from "@/types/auth.types";
import { addToast } from "@heroui/toast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigationWithProgress } from "../useNavigationWithProgress";
import { persistor } from "@/libs/store";

export const useAuthMutation = () => {
  const router = useNavigationWithProgress();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: AuthRequestType) => {
      const loginResponse = await authService.login(credentials);
      await new Promise((resolve) => setTimeout(resolve, 100));
      const userData = await authService.validateSession();
      return { loginResponse, userData };
    },

    onSuccess: async ({ userData }) => {
      try {
        await persistor.purge();
        await new Promise((resolve) => setTimeout(resolve, 150));
        await persistor.persist();
      } catch (error) {}

      await queryClient.invalidateQueries({ queryKey: ["auth-check"] });

      addToast({
        color: "success",
        title: "Login Berhasil!",
        description: `Selamat datang ${userData.data.name || "kembali"}!`,
      });

      const redirectPath = getRedirectPathBasedOnRole(userData.data.role_id);
      await new Promise((resolve) => setTimeout(resolve, 200));
      router.push(redirectPath);
      router.refresh();
    },

    onError: (error: any) => {
      addToast({
        color: "danger",
        title: "Login Gagal!",
        description:
          error.message || "Pastikan data yang anda inputkan sudah sesuai",
      });
    },
  });
};

export const useAuthCheck = () => {
  return useQuery({
    queryKey: ["auth-check"],
    queryFn: async () => {
      try {
        const userData = await authService.validateSession();
        return userData.data;
      } catch (error) {
        return null;
      }
    },
    staleTime: 0,
    gcTime: 1000 * 60 * 5,
    retry: false,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    refetchOnReconnect: true,
  });
};

export const useLogoutMutation = () => {
  const router = useNavigationWithProgress();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.logout,
    onSuccess: async () => {
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("user_data");
        localStorage.removeItem("token");
      }

      queryClient.clear();

      try {
        await persistor.purge();
        await new Promise((resolve) => setTimeout(resolve, 150));
      } catch (error) {}

      addToast({
        color: "success",
        title: "Logout Berhasil!",
        description: "Sampai jumpa!",
      });

      await new Promise((resolve) => setTimeout(resolve, 200));
      window.location.href = "/login";
    },

    onError: async () => {
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("user_data");
        localStorage.removeItem("token");
      }

      queryClient.clear();

      try {
        await persistor.purge();
        await new Promise((resolve) => setTimeout(resolve, 150));
      } catch (error) {}

      window.location.href = "/login";
    },
  });
};
