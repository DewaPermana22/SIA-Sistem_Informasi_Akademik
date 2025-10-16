import { StudentRowTable } from "@/types/student.types";
import { useState, useMemo, useEffect } from "react";
import { useStudentData } from "./useStudentData";
import { PaginateStudentsUseCase } from "@/application/usecases/student-usecase/paginate-student.use-case";


interface UseStudentManagementProps {
  idKelas?: number;
  initialItemsPerPage?: number;
  initialSortBy?: keyof StudentRowTable;
}

export const useStudentManagement = ({
  idKelas,
  initialItemsPerPage = 10,
  initialSortBy = "namaSiswa",
}: UseStudentManagementProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(initialItemsPerPage);
  const [sortConfig, setSortConfig] = useState<{
    sortBy: keyof StudentRowTable;
    direction: "asc" | "desc";
  }>({ sortBy: initialSortBy, direction: "asc" });

  // Gunakan hook data siswa yang sudah ada
  const {
    dataSiswa: filteredStudents,
    isLoading,
    isError,
    error,
    refetch,
    formatStudent,
    validateStudent,
    prefetchSiswaData,
    invalidateSiswaData,
    totalSiswa,
    hasSiswa,
  } = useStudentData({
    idKelas,
    searchQuery,
    sortBy: sortConfig.sortBy,
    sortDirection: sortConfig.direction,
  });

  // Inisialisasi use case untuk pagination
  const paginateUseCase = useMemo(() => new PaginateStudentsUseCase(), []);

  // Paginate students
  const [paginatedStudents, setPaginatedStudents] = useState<StudentRowTable[]>([]);

  useEffect(() => {
    const getPaginatedStudents = async () => {
      const result = await paginateUseCase.execute(filteredStudents, currentPage, itemsPerPage);
      setPaginatedStudents(result);
    };
    getPaginatedStudents();
  }, [filteredStudents, currentPage, itemsPerPage, paginateUseCase]);

  // Total pages
  const totalPages = useMemo(() => {
    return paginateUseCase.getTotalPages(filteredStudents.length, itemsPerPage);
  }, [filteredStudents.length, itemsPerPage, paginateUseCase]);

  // Handle sort
  const handleSort = (sortBy: keyof StudentRowTable) => {
    setSortConfig((prev) => ({
      sortBy,
      direction:
        prev.sortBy === sortBy && prev.direction === "asc" ? "desc" : "asc",
    }));
    setCurrentPage(1); // Reset ke page 1 ketika sort berubah
  };

  // Handle search dengan reset ke page 1
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  // Handle items per page change
  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  return {
    // State
    searchQuery,
    currentPage,
    itemsPerPage,
    sortConfig,

    // Actions
    setSearchQuery: handleSearch,
    setCurrentPage,
    setItemsPerPage: handleItemsPerPageChange,
    handleSort,
    refetch,

    // Data
    allStudents: filteredStudents,
    paginatedStudents,

    // Use case functions
    formatStudent,
    validateStudent,

    // Cache management
    prefetchSiswaData,
    invalidateSiswaData,

    // Metadata
    totalPages,
    visibleCount: paginatedStudents.length,
    totalCount: filteredStudents.length,
    hasData: hasSiswa,

    // Status
    isLoading,
    isError,
    error,
  };
};
