import { detailSiswa, GetSiswaIntoClass } from "@/api/services/siswa_service";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";

export const useDataSiswa = (idKelas?: number) => {
  const queryClient = useQueryClient();

  const {
    data: dataSiswa,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["siswa-in-class", idKelas],
    queryFn: async () => {
      if (!idKelas || idKelas <= 0) throw new Error("ID Kelas tidak valid");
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
