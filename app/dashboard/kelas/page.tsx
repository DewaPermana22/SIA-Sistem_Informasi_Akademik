'use client'
import HeaderDashboardPages from '@/components/atoms/dashboard/header-dashboard'
import CardKelas from '@/components/moleculs/card/card-kelas';
import { useKelas } from '@/hooks/datasource/useKelas'
import { useNavigationWithProgress } from '@/hooks/useNavigationWithProgress';
import React from 'react'

interface KelasType {
  id: number,
  kelasId: number,
  namaKelas: string,
  jumlah_siswa: number,
  waliKelas: string
}

const Page = () => {
  const router = useNavigationWithProgress();

  const { dataKelas, isLoading, isError, error, refetch } = useKelas();

  const handleDetailKelas = (kelasId: number) => {
    router.push(`/dashboard/kelas/${kelasId}`);
  };

  if (isLoading) return (
    <div className="flex justify-center items-center p-8">
      <p>Loading data kelas...</p>
    </div>
  );

  if (isError) return (
    <div className="flex flex-col items-center justify-center p-8">
      <p className="text-red-500 mb-4">Error: {error?.message}</p>
      <button
        onClick={() => refetch()}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Coba Lagi
      </button>
    </div>
  );

  return (
    <div className='gap-7 flex-col flex'>
      <HeaderDashboardPages
        title='Daftar Kelas Tersedia'
        descriptionText='Tambahkan, ubah, atau hapus data siswa di kelas yang anda ajar.'
      />
      <div className='grid grid-cols-1 xl:grid-cols-4 gap-3'>
        {dataKelas?.map((kelas: KelasType) => (
          <CardKelas
            key={kelas.id}
            namaKelas={kelas.namaKelas}
            jumlahSiswa={kelas.jumlah_siswa}
            waliKelas={kelas.waliKelas ? kelas.waliKelas : 'Anonymous'}
            onDetail={() => handleDetailKelas(kelas.kelasId)}
          />
        ))}
      </div>
    </div>
  )
}

export default Page