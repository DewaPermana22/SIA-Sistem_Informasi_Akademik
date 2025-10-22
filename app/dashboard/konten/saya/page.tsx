'use client';

import HeaderDashboardPages from '@/components/atoms/dashboard/header-dashboard'
import { ProtectedRoute } from '@/components/Guard/ProtectedRoute';
import DeleteModal from '@/components/moleculs/modals/application-modal/delete-modal';
import TableBerita, { Column, Row } from '@/components/organism/tables/table-berita';
import { useBerita } from '@/hooks/datasource/useBerita';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { useNavigationWithProgress } from '@/hooks/useNavigationWithProgress';
import { closeModals } from '@/libs/features/ModalSlice';
import React from 'react'

const Page = () => {
    const router = useNavigationWithProgress();
    const modal = useAppSelector((state) => state.modals);
    const dispatch = useAppDispatch();
    const { dataBeritaSaya, isLoading, isError, error, refetch } = useBerita();

    const columns: Column[] = [
        {
            key: "gambar",
            label: "Gambar",
            width: "100px" as any
        },
        {
            key: "judul",
            label: "Judul & Ringkasan",
        },
        {
            key: "kategori",
            label: "Kategori",
            width: "120px" as any
        },

        {
            key: "views",
            label: "Views",
            width: "100px" as any
        },
        {
            key: "action",
            label: "Action",
            width: "150px" as any
        },
    ];
    const handleRowAction = (row: Row) => {
        router.push(`/dashboard/berita/edit/${row.id}`);
    };

    if (isError) {
        return (
            <main>
                <HeaderDashboardPages
                    title="Kelola data Berita"
                    descriptionText="Sistem terpusat untuk mengelola konten berita dengan cepat dan terstruktur."
                />
                <div className="p-4">
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                        <p className="font-bold">Error memuat data!</p>
                        <p className="text-sm">{error?.message || 'Gagal memuat data berita'}</p>
                        <button
                            onClick={() => refetch()}
                            className="mt-2 text-sm underline hover:no-underline"
                        >
                            Coba lagi
                        </button>
                    </div>
                </div>
            </main>
        );
    }

    const rows: Row[] = Array.isArray(dataBeritaSaya) ? dataBeritaSaya : [];

    function handleAddNew(): void {
        router.push('/dashboard/konten/unggah');
    }

    return (
        <ProtectedRoute allowedRoles={[1, 2]}>
            <main className='flex flex-col gap-7'>
                <HeaderDashboardPages
                    title="Kelola data Berita"
                    descriptionText="Sistem terpusat untuk mengelola konten berita dengan cepat dan terstruktur."
                />
                <TableBerita
                    columns={columns}
                    rows={rows}
                    isLoading={isLoading}
                    onAddNew={handleAddNew}
                    onRowAction={handleRowAction}
                />
            </main>

            <DeleteModal isOpen={modal.delete_confirmation} title='Hapus Berita' descriptionText='Apakah anda yakin ingin menghapus berita ini?' onClose={() => dispatch(closeModals('delete_confirmation'))} />
        </ProtectedRoute>
    );
};

export default Page;