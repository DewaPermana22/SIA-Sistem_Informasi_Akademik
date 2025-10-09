'use client';

import HeaderDashboardPages from '@/components/atoms/dashboard/header-dashboard'
import { ProtectedRoute } from '@/components/Guard/ProtectedRoute';
import DeleteModal from '@/components/moleculs/modals/delete-modal';
import TableDataSiswa, { ColumnTableSiswa, RowTableSiswa } from '@/components/organism/tables/table-data-siswa';
import { useDataSiswa } from '@/hooks/datasource/useDataSiswa';
import { useKelas } from '@/hooks/datasource/useKelas';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { useNavigationWithProgress } from '@/hooks/useNavigationWithProgress';
import { closeModals } from '@/libs/features/ModalSlice';
import { Button } from '@heroui/button';
import { ArrowBigLeftDashIcon, RefreshCw } from 'lucide-react';
import { useParams } from 'next/navigation';
import React, { useEffect } from 'react'

const Page = () => {
  const router = useNavigationWithProgress();
  const { id } = useParams();
  const modal = useAppSelector((state) => state.modals);
  const dispatch = useAppDispatch();
  const {dataKelas} = useKelas();

  interface Kelas {
    id: number;
    namaKelas: string;
  }

  const namaKelas : string = (dataKelas?.find((kelas: Kelas) => kelas.id === Number(id))?.namaKelas) || '';

  const kelasId = Number(id) || 0;

  const {
    dataSiswa,
    isLoading,
    refetch
  } = useDataSiswa(kelasId);

  useEffect(() => {
  }, [kelasId]);

  const columns: ColumnTableSiswa[] = [
    {
      key: "namaSiswa",
      label: "Nama Siswa",
      width: "200px" as any
    },
    {
      key: "nisn",
      label: "NISN",
      width: "120px" as any
    },
    {
      key: "nis",
      label: "NIS",
      width: "120px" as any
    },
    {
      key: "jenisKelamin",
      label: "Jenis Kelamin",
      width: "130px" as any
    },
    {
      key: "namaKelas",
      label: "Kelas",
      width: "120px" as any
    },
    {
      key: "alamat",
      label: "Alamat",
    },
    {
      key: "action",
      label: "Aksi",
      width: "80px" as any
    },
  ];

  const handleRowAction = (row: RowTableSiswa) => {
    router.push(`/dashboard/siswa/edit/${row.id}`);
  };

  const handleRefresh = () => {
    refetch();
  };

  const rows: RowTableSiswa[] = Array.isArray(dataSiswa) ? dataSiswa : [];

  function handleAddNew(): void {
    router.push('/dashboard/siswa/tambah');
  }

  return (
    <ProtectedRoute allowedRoles={[1, 2]}>
      <main className='flex flex-col gap-7'>
        <div className='flex justify-between items-center'>
          <HeaderDashboardPages
            title={`Data Siswa Kelas ${namaKelas}`}
            descriptionText="Sistem terpusat untuk mengelola data siswa dengan cepat dan terstruktur."
          />
          <div className="flex gap-2">
            <Button
              onPress={handleRefresh}
              className='bg-[var(--green)] text-white'
              startContent={<RefreshCw size={16} />}
              isLoading={isLoading}
            >
              Refresh
            </Button>
            <Button
              onPress={router.back}
              className='bg-[var(--blue)] text-white'
              startContent={<ArrowBigLeftDashIcon size={20} />}
            >
              Kembali
            </Button>
          </div>
        </div>

        <TableDataSiswa
          columns={columns}
          rows={rows}
          isLoading={isLoading}
          onAddNew={handleAddNew}
          onRowAction={handleRowAction}
        />
      </main>

      <DeleteModal
        isOpen={modal.delete_confirmation}
        title='Hapus Siswa'
        descriptionText='Apakah anda yakin ingin menghapus data siswa ini?'
        onClose={() => dispatch(closeModals('delete_confirmation'))}
      />
    </ProtectedRoute>
  );
};

export default Page;