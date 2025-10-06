'use client'
import HeaderDashboardPages from '@/components/atoms/dashboard/header-dashboard'
import CardKelas from '@/components/moleculs/card/card-kelas';
import { useKelas } from '@/hooks/datasource/useKelas'
import React from 'react'

const page = () => {
  const { dataKelas, isLoading, isError, error, refetch } = useKelas();
  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error?.message}</p>;

  return (
    <div className='gap-7 flex-col flex'>
      <HeaderDashboardPages title='Daftar Kelas Tersedia' descriptionText='Tambahkan, ubah, atau hapus data siswa di kelas yang anda ajar.' />
      <div className='grid grid-cols-1 xl:grid-cols-4 gap-3'>
        {dataKelas?.map((kelas: any) => (
          <CardKelas key={kelas.id} namaKelas={kelas.namaKelas} jumlahSiswa={kelas.jumlah_siswa} waliKelas={kelas.waliKelas ? kelas.waliKelas : 'Annonymous'} onDetail={() => { }} />
        ))}
      </div>
    </div>
  )
}

export default page