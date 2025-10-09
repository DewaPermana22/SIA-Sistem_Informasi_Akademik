"use client";

import { GetSiswaIntoClass } from "@/api/services/siswa_service";
import { useQuery } from "@tanstack/react-query";

export const useDataSiswa = (idKelas: number) => {
  const {
    data: dataSiswa,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["siswa-in-class", idKelas],
    queryFn: async () => {
      if (!idKelas || idKelas <= 0) {
        throw new Error("ID Kelas tidak valid");
      }
      const res = await GetSiswaIntoClass(idKelas);
      return res.data;
    },
    enabled: !!idKelas && idKelas > 0,
    staleTime: 5 * 60 * 1000,
  });

  return {
    dataSiswa,
    isLoading,
    isError,
    error,
    refetch,
  };
};
