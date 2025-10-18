import React from 'react';
import { BaseTable } from './base/base-table';
import { Student } from '@/types/student.types';
import { TableDataSiswaProps } from '@/types/table.types';
import { TableProvider } from '@/application/contexts/table-context';
import { studentColumns } from '@/components/moleculs/tables/table-columns/student-table-columns';
import exp from 'constants';


const TableDataSiswa = ({
  data,
  isLoading = false,
  searchQuery,
  onSearchChange,
  currentPage,
  totalPages,
  onPageChange,
  totalCount,
  visibleCount,
  onRefresh,
  onAdd,
  onRowAction,
  onDelete,
  onEdit
}: TableDataSiswaProps) => {

  const tableContextValue = {
    onEdit,
    onDelete,
    onRowAction,
  };

  return (
    <TableProvider value={tableContextValue}>
      <BaseTable<Student>
        columns={studentColumns}
        data={data}
        isLoading={isLoading}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        totalCount={totalCount}
        visibleCount={visibleCount}
        onRefresh={onRefresh}
        onAdd={onAdd}
        addButtonText="Tambah Siswa"
        searchPlaceholder="Cari siswa..."
        emptyMessage="Tidak ada data siswa"
        loadingMessage="Memuat data siswa..."
      />
    </TableProvider>
  );
};

export default TableDataSiswa;