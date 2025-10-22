'use client';

import HeaderDashboardPages from '@/components/atoms/dashboard/header-dashboard';
import { ProtectedRoute } from '@/components/Guard/ProtectedRoute';
import AddSiswaModal from '@/components/moleculs/modals/student/add-siswa-modal';
import DeleteModal from '@/components/moleculs/modals/application-modal/delete-modal';
import TableDataSiswa from '@/components/organism/tables/table-data-siswa';
import { useKelas } from '@/hooks/datasource/useKelas';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { useNavigationWithProgress } from '@/hooks/useNavigationWithProgress';
import { closeModals } from '@/libs/features/ModalSlice';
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
    dataKelas?.find((k: any) => k.kelasId === kelasId)?.namaKelas || '',
    [dataKelas, kelasId]
  );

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
        <TableDataSiswa />
      </main>

      <AddSiswaModal
        idKelas={kelasId}
        isOpen={modal.add_siswa_modal}
        onClose={() => dispatch(closeModals('add_siswa_modal'))}
      />
    </ProtectedRoute>
  );
};

export default Page;