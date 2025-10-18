'use client';

import HeaderDashboardPages from '@/components/atoms/dashboard/header-dashboard';
import { ProtectedRoute } from '@/components/Guard/ProtectedRoute';
import AddSiswaModal from '@/components/moleculs/modals/add-siswa-modal';
import DeleteModal from '@/components/moleculs/modals/delete-modal';
import TableDataSiswa from '@/components/organism/tables/table-data-siswa';
import { useStudentData } from '@/hooks/datasource/siswa/useStudentData';
import { useKelas } from '@/hooks/datasource/useKelas';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { useNavigationWithProgress } from '@/hooks/useNavigationWithProgress';
import { closeModals, openModals } from '@/libs/features/ModalSlice';
import { replaceSpaceWithDash } from '@/libs/utils/string_formater';
import { Student } from '@/types/student.types';
import { Button } from '@heroui/button';
import { ArrowBigLeftDashIcon } from 'lucide-react';
import { useParams } from 'next/navigation';
import { useMemo } from 'react';

const Page = () => {
  const router = useNavigationWithProgress();
  const { id } = useParams();
  const modal = useAppSelector((state) => state.modals);
  const dispatch = useAppDispatch();
  const { dataKelas } = useKelas();

  const kelasId = useMemo(() => Number(id) || 0, [id]);
  const namaKelas = useMemo(() =>
    dataKelas?.find((k: any) => k.id === kelasId)?.namaKelas || '',
    [dataKelas, kelasId]
  );

  const {
    paginatedStudents,
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    totalPages,
    totalCount,
    visibleCount,
    isLoading,
    refetch,
    isError,
    error,
  } = useStudentData({
    idKelas: kelasId,
    initialItemsPerPage: 10,
    initialSortBy: 'namaSiswa',
  });

  const handleRowAction = (row: Student) => {
    router.push(
      `/dashboard/kelas/${replaceSpaceWithDash(namaKelas, true)}/edit/siswa/${row.id}`
    );
  };

  if (isError) {
    return (
      <ProtectedRoute allowedRoles={[1, 2]}>
        <main className="flex flex-col gap-7">
          <div className="flex justify-between gap-5 sm:gap-0 items-center">
            <HeaderDashboardPages
              title={`Data Siswa Kelas ${namaKelas}`}
              descriptionText="Sistem terpusat untuk mengelola data siswa."
            />
            <Button
              onPress={router.back}
              className="bg-[var(--blue)] text-white"
              startContent={<ArrowBigLeftDashIcon size={20} />}
            >
              Kembali
            </Button>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-red-800 font-semibold text-lg mb-2">
              Terjadi Kesalahan
            </h3>
            <p className="text-red-700 mb-4">
              {error?.message || 'Gagal memuat data siswa'}
            </p>
            <Button onPress={() => refetch()} className="bg-red-600 text-white">
              Coba Lagi
            </Button>
          </div>
        </main>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={[1, 2]}>
      <main className="flex flex-col gap-7">
        <div className="flex justify-between gap-5 sm:gap-0 items-center">
          <HeaderDashboardPages
            title={`Data Siswa Kelas ${namaKelas}`}
            descriptionText="Sistem terpusat untuk mengelola data siswa dengan cepat dan terstruktur."
          />
          <Button
            onPress={router.back}
            className="bg-[var(--blue)] text-white"
            startContent={<ArrowBigLeftDashIcon size={20} />}
          >
            Kembali
          </Button>
        </div>

        <TableDataSiswa
          data={paginatedStudents}
          isLoading={isLoading}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          currentPage={currentPage}
          totalPages={totalPages}
          onDelete={() => alert('ss')}
          onEdit={() => alert('ss')}
          onPageChange={setCurrentPage}
          totalCount={totalCount}
          visibleCount={visibleCount}
          onRefresh={refetch}
          onAdd={() => dispatch(openModals("add_siswa_modal"))}
          onRowAction={handleRowAction}
        />

      </main>

      <DeleteModal
        isOpen={modal.delete_confirmation}
        title="Hapus Siswa"
        descriptionText="Apakah anda yakin ingin menghapus data siswa ini?"
        onClose={() => dispatch(closeModals('delete_confirmation'))}
      />

      <AddSiswaModal
        idKelas={kelasId}
        isOpen={modal.add_siswa_modal}
        onClose={() => dispatch(closeModals('add_siswa_modal'))}
      />
    </ProtectedRoute>
  );
};

export default Page;