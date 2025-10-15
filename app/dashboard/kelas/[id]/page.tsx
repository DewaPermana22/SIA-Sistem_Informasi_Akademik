'use client';

import HeaderDashboardPages from '@/components/atoms/dashboard/header-dashboard'
import { ProtectedRoute } from '@/components/Guard/ProtectedRoute';
import AddSiswaModal from '@/components/moleculs/modals/add-siswa-modal';
import DeleteModal from '@/components/moleculs/modals/delete-modal';
import TableDataSiswa, { ColumnTableSiswa, RowTableSiswa } from '@/components/organism/tables/table-data-siswa';
import { useDataSiswa } from '@/hooks/datasource/siswa/useDataSiswa';
import { useKelas } from '@/hooks/datasource/useKelas';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { useNavigationWithProgress } from '@/hooks/useNavigationWithProgress';
import { closeModals } from '@/libs/features/ModalSlice';
import { replaceSpaceWithDash } from '@/libs/utils/string_formater';
import { Button } from '@heroui/button';
import { ArrowBigLeftDashIcon, RefreshCw } from 'lucide-react';
import { useParams } from 'next/navigation';
import React, { useEffect } from 'react'

const Page = () => {
  const router = useNavigationWithProgress();
  const { id } = useParams();
  const modal = useAppSelector((state) => state.modals);
  const dispatch = useAppDispatch();
  const { dataKelas } = useKelas();

  interface Kelas {
    id: number;
    namaKelas: string;
  }

  const namaKelas: string = (dataKelas?.find((kelas: Kelas) => kelas.id === Number(id))?.namaKelas) || '';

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
    router.push(`/dashboard/kelas/${replaceSpaceWithDash(namaKelas, true)}/edit/siswa/${row.id}`);
  };

  const handleRefresh = () => {
    refetch();
  };

  const rows: RowTableSiswa[] = Array.isArray(dataSiswa) ? dataSiswa : [];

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
              className='text-white bg-purple-600'
              isIconOnly
              title='Refresh'
              startContent={<RefreshCw size={16} />}
              isLoading={isLoading}
            />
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
          onRowAction={handleRowAction}
        />
      </main>

      <DeleteModal
        isOpen={modal.delete_confirmation}
        title='Hapus Siswa'
        descriptionText='Apakah anda yakin ingin menghapus data siswa ini?'
        onClose={() => dispatch(closeModals('delete_confirmation'))}
      />
      <AddSiswaModal idKelas={kelasId} isOpen={modal.add_siswa_modal} onClose={() => dispatch(closeModals('add_siswa_modal'))} />
    </ProtectedRoute>
  );
};

export default Page;