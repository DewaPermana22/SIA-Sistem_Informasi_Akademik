'use client';
import { authService } from "@/api/services/auth_service";
import { getRedirectPathBasedOnRole } from "@/libs/utils/get_redirect_path";
import { AuthRequestType } from "@/types/auth.types";
import { addToast } from "@heroui/toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigationWithProgress } from "../useNavigationWithProgress";

export const useAuthMutation = () => {
  const router = useNavigationWithProgress();

  return useMutation({
    mutationFn: async (credentials: AuthRequestType) => {
      const loginResponse = await authService.login(credentials);

      await new Promise((resolve) => setTimeout(resolve, 100));

      const userData = await authService.validateSession();

      return { loginResponse, userData };
    },

    onSuccess: ({ userData }) => {
      addToast({
        color: "success",
        title: "Login Berhasil!",
        description: `Selamat datang ${userData.data.name || "kembali"}!`,
      });

      const redirectPath = getRedirectPathBasedOnRole(userData.data.role_id);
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
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  });
};

export const useLogoutMutation = () => {
  const router = useNavigationWithProgress();

  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("user_data");
      }

      addToast({
        color: "success",
        title: "Logout Berhasil!",
        description: "Sampai jumpa!",
      });

      router.push("/login");
      router.refresh();
    },
    onError: () => {
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("user_data");
      }
      router.push("/login");
    },
  });
};
