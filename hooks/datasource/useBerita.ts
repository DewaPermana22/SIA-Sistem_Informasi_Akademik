"use client";
import { fetchBeritaSaya } from "@/application/services/berita_service";
import { useQuery } from "@tanstack/react-query";

export const useBerita = () => {
  const {
    data: dataBeritaSaya,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["beritaku"],
    queryFn: async () => {
      const res = await fetchBeritaSaya();
      return res.data;
    },
  });

  return { dataBeritaSaya, isLoading, isError, error, refetch };
};
