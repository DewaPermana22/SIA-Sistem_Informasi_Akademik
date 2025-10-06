'use client'
import { GetKelasIteach } from "@/api/services/kelas_service";
import { useQuery } from "@tanstack/react-query";

export const useKelas = () => {
  const {
    data: dataKelas,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["kelas-i-teach"],
    queryFn: async () => {
      const res = await GetKelasIteach();
      return res.data;
    },
  });

  return { dataKelas, isLoading, isError, error, refetch };
};
