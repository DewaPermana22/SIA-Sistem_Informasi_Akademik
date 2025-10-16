"use client";

import {
  addSiswaToClass,
  addSiswaToClassParams,
} from "@/application/services/siswa_service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useAddSiswa = (idKelas: number) => {
  const queryClient = useQueryClient();

  const addSiswaMutation = useMutation({
    mutationFn: async (data: addSiswaToClassParams) => {
      if (!idKelas || idKelas <= 0) {
        throw new Error("ID Kelas tidak valid");
      }
      const res = await addSiswaToClass(data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["siswa-in-class", idKelas] });
    },
    onError: (error) => {
      console.error("Error adding siswa:", error);
    },
  });

  return {
    addSiswa: addSiswaMutation.mutate,
    addSiswaAsync: addSiswaMutation.mutateAsync,
    isLoading: addSiswaMutation.isPending,
    isSuccess: addSiswaMutation.isSuccess,
    isError: addSiswaMutation.isError,
    error: addSiswaMutation.error,
    reset: addSiswaMutation.reset,
  };
};
