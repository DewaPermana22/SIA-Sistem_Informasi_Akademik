import { ApiResponse, Student } from "@/types/student.types";
import { useState, useMemo, useCallback } from "react";
import { useDebounce } from "use-debounce";
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  GetSiswaIntoClass,
} from "@/application/services/siswa_service";
import { FormatStudentDisplayUseCase } from "@/application/usecases/student-usecase/management/format-student-display.use-case";
import { ValidateStudentUseCase } from "@/application/usecases/student-usecase/management/validate-student.use-case";

interface UseStudentDataProps {
  idKelas?: number;
  initialItemsPerPage?: number;
  initialSortBy?: keyof Student;
}

export const useStudentData = ({
  idKelas,
  initialItemsPerPage = 10,
}: UseStudentDataProps) => {
  const queryClient = useQueryClient();

  // state
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(initialItemsPerPage);

  const [debouncedSearchQuery] = useDebounce(searchQuery, 500);

  // use case
  const formatUseCase = useMemo(() => new FormatStudentDisplayUseCase(), []);
  const validateUseCase = useMemo(() => new ValidateStudentUseCase(), []);

  const {
    data: apiResponse,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "siswa-in-class",
      idKelas,
      currentPage,
      itemsPerPage,
      debouncedSearchQuery,
    ],
    queryFn: async (): Promise<ApiResponse> => {
      if (!idKelas || idKelas <= 0) throw new Error("ID Kelas tidak valid");

      const res = await GetSiswaIntoClass({
        classroomId: idKelas,
        page: currentPage,
        limit: itemsPerPage,
        query: debouncedSearchQuery,
      });

      return res as ApiResponse;
    },
    enabled: !!idKelas && idKelas > 0,
    staleTime: 2 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  const rawDataFromApi = apiResponse?.data || [];

  const transformedData = useMemo(() => {
    return [...rawDataFromApi];
  }, [rawDataFromApi]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const formatStudent = useCallback(
    (student: Student) => {
      return formatUseCase.execute(student);
    },
    [formatUseCase]
  );

  const validateStudent = useCallback(
    (student: Partial<Student>) => {
      return validateUseCase.execute(student);
    },
    [validateUseCase]
  );

  const prefetchSiswaData = useCallback(
    (
      prefetchIdKelas: number,
      prefetchPage: number = 1,
      prefetchSearch: string = ""
    ) => {
      queryClient.prefetchQuery({
        queryKey: [
          "siswa-in-class",
          prefetchIdKelas,
          prefetchPage,
          itemsPerPage,
          prefetchSearch,
        ],
        queryFn: async (): Promise<ApiResponse> => {
          const res = await GetSiswaIntoClass({
            classroomId: prefetchIdKelas,
            page: prefetchPage,
            limit: itemsPerPage,
            query: prefetchSearch,
          });
          return res as ApiResponse;
        },
      });
    },
    [queryClient, itemsPerPage]
  );

  const invalidateSiswaData = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["siswa-in-class"] });
  }, [queryClient]);

  const isSearching = searchQuery.trim().length > 0;
  const isNotFound = isSearching && !isFetching && transformedData.length === 0;

  return {
    // State
    searchQuery,
    currentPage,
    itemsPerPage,

    // Actions
    setSearchQuery: handleSearch,
    setCurrentPage: handlePageChange,
    refetch,

    // Data
    rawDataSiswa: rawDataFromApi,
    allStudents: transformedData,
    paginatedStudents: transformedData,

    formatStudent,
    validateStudent,

    // Cache management
    prefetchSiswaData,
    invalidateSiswaData,

    totalPages: apiResponse?.totalPages || 0,
    visibleCount: transformedData.length,
    totalCount: apiResponse?.totalData || 0,
    hasData: transformedData.length > 0,
    isSearching,
    isNotFound,

    // Status
    isLoading,
    isFetching,
    isError,
    error,
  };
};