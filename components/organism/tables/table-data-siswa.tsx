import React, { useMemo, useState } from 'react';
import { Student } from '@/types/student.types';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { openModals, closeModals } from '@/libs/features/ModalSlice';
import { useStudentData } from '@/hooks/datasource/siswa/useStudentData';
import { useStudentMutation } from '@/hooks/mutation/data-siswa-mutation';
import { useParams } from 'next/navigation';
import { studentColumns } from '@/components/moleculs/tables/table-columns/student-table-columns';
import { StudentCellRenderer } from '@/components/moleculs/tables/table-cells/students/student-cell-renderer';
import DeleteModal from '@/components/moleculs/modals/application-modal/delete-modal';
import { BaseTable } from './base/base-table';
import { addToast } from '@heroui/toast';
import StudentDetailModal from '@/components/moleculs/modals/student/student-detail-modal';

const TableDataSiswa = () => {
  const { id } = useParams();
  const kelasId = useMemo(() => Number(id) || 0, [id]);

  const modal = useAppSelector((state) => state.modals);
  const dispatch = useAppDispatch();
  const { deleteStudentAsync } = useStudentMutation(kelasId);

  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null); // TAMBAHKAN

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
    isNotFound,
    isFetching,
    refetch,
  } = useStudentData({
    idKelas: kelasId,
    initialItemsPerPage: 10,
    initialSortBy: 'namaSiswa',
  });

  const openModalAddStudent = () => {
    dispatch(openModals("add_siswa_modal"));
  };

  const handleDeleteClick = (student: Student) => {
    setStudentToDelete(student);
    dispatch(openModals('delete_confirmation'));
  };

  const handleConfirmDelete = async () => {
    if (!studentToDelete) return;

    try {
      await deleteStudentAsync(studentToDelete.siswaId);
      dispatch(closeModals('delete_confirmation'));
      setStudentToDelete(null);
      addToast({
        title: 'Berhasil!',
        description: 'Siswa berhasil dihapus',
        color: 'success',
        isClosing: true,
      });
    } catch (error) {
      console.error('Gagal menghapus siswa:', error);
    }
  };

  const handleCloseModal = () => {
    dispatch(closeModals('delete_confirmation'));
    setStudentToDelete(null);
  };

  const handleRowClick = (student: Student) => {
    setSelectedStudent(student);
    dispatch(openModals('student_detail_modal'));
  };

  const handleCloseMdalDetail = () => {
    dispatch(closeModals("student_detail_modal"))
    setSelectedStudent(null);
  }

  const columns = useMemo(() =>
    studentColumns.map(col => ({
      ...col,
      renderCell: (student: Student, columnKey: keyof Student) => (
        <StudentCellRenderer
          student={student}
          columnKey={columnKey}
          onDelete={handleDeleteClick}
        />
      )
    })),
    []
  );

  return (
    <>
      <BaseTable<Student>
        columns={columns}
        data={paginatedStudents}
        isLoading={isLoading}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalCount={totalCount}
        visibleCount={visibleCount}
        onRefresh={refetch}
        isFetching={isFetching}
        isNotFound={isNotFound}
        onAdd={openModalAddStudent}
        onRowAction={handleRowClick}
        addButtonText="Tambah Siswa"
        searchPlaceholder="Cari siswa..."
        emptyMessage="Tidak ada data siswa"
        loadingMessage="Memuat data siswa..."
      />

      <DeleteModal
        onSubmit={handleConfirmDelete}
        isOpen={modal.delete_confirmation}
        title="Hapus Siswa"
        descriptionText={`Apakah anda yakin ingin menghapus data siswa ${studentToDelete?.namaSiswa}?`}
        onClose={handleCloseModal}
      />

      <StudentDetailModal studentId={Number(selectedStudent?.siswaId)} isOpen={modal.student_detail_modal} onClose={handleCloseMdalDetail} />
    </>
  );
};

export default TableDataSiswa;