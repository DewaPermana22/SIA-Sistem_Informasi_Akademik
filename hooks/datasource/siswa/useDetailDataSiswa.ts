'use client'

import { detailSiswa } from "@/application/services/siswa_service";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useEffect } from "react";

export const useDetailDataSiswa = (anotherId? : number | null) => {
    const { siswa_id } = useParams();
    let idSiswa = Number(siswa_id);
    if (anotherId != null && siswa_id == null) {
      idSiswa = Number(anotherId)
    }

    const {
    data: detailDataSiswa,
    isLoading: isLoadingDetailSiswa,
    isError: isErrorDetailSiswa,
    error: errorDetailSiswa,
    refetch: refetchDetailSiswa,
  } = useQuery({
    queryKey: ['siswa-detail', idSiswa],
    queryFn: async () => {
      if (!idSiswa || idSiswa <= 0) throw new Error("ID Siswa tidak valid");
      const res = await detailSiswa(idSiswa);
      return res.data;
    },
    enabled: !!idSiswa && idSiswa > 0,
    // staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (idSiswa && idSiswa > 0) {
      refetchDetailSiswa();
    }
  }, [idSiswa, refetchDetailSiswa]);

  return {
    detailDataSiswa,
    isLoadingDetailSiswa,
    isErrorDetailSiswa,
    errorDetailSiswa,
    refetchDetailSiswa,
  }
}