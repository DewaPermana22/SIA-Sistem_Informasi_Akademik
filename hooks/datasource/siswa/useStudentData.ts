import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import { GetSiswaIntoClass } from "@/application/services/siswa_service";
import { StudentRowTable } from "@/types/student.types";
import { FilterStudentUseCase } from "@/application/usecases/student-usecase/filter-student.use-case";
import { SortStudentsUseCase } from "@/application/usecases/student-usecase/sort-student-data.use-case";
import { FormatStudentDisplayUseCase } from "@/application/usecases/student-usecase/format-student-display.use-case";
import { ValidateStudentUseCase } from "@/application/usecases/student-usecase/validate-student.use-case";


interface useStudentDataProps {
  idKelas?: number;
  searchQuery?: string;
  sortBy?: keyof StudentRowTable;
  sortDirection?: 'asc' | 'desc';
}

export const useStudentData = ({
  idKelas,
  searchQuery = "",
  sortBy = "namaSiswa",
  sortDirection = "asc"
}: useStudentDataProps) => {
  const queryClient = useQueryClient();

  // Inisialisasi use cases
  const filterUseCase = useMemo(() => new FilterStudentUseCase(), []);
  const sortUseCase = useMemo(() => new SortStudentsUseCase(), []);
  const formatUseCase = useMemo(() => new FormatStudentDisplayUseCase(), []);
  const validateUseCase = useMemo(() => new ValidateStudentUseCase(), []);

  // Query untuk mendapatkan data siswa
  const {
    data: rawDataSiswa,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["siswa-in-class", idKelas],
    queryFn: async () => {
      if (!idKelas || idKelas <= 0) throw new Error("ID Kelas tidak valid");
      const res = await GetSiswaIntoClass(idKelas);
      return res.data as StudentRowTable[];
    },
    enabled: !!idKelas && idKelas > 0,
    staleTime: 5 * 60 * 1000,
  });

  // Transformasi data dengan use cases
  const transformedData = useMemo(() => {
    if (!rawDataSiswa) return [];

    let processedData = [...rawDataSiswa];

    // Filter data
    if (searchQuery.trim()) {
      processedData = filterUseCase.execute(processedData, searchQuery);
    }

    // Sort data
    processedData = sortUseCase.execute(processedData, sortBy, sortDirection);

    return processedData;
  }, [rawDataSiswa, searchQuery, sortBy, sortDirection, filterUseCase, sortUseCase]);

  // Format individual student untuk display
  const formatStudent = (student: StudentRowTable) => {
    return formatUseCase.execute(student);
  };

  // Validasi student data
  const validateStudent = (student: Partial<StudentRowTable>) => {
    return validateUseCase.execute(student);
  };

  // Prefetch data untuk optimasi
  const prefetchSiswaData = (prefetchIdKelas: number) => {
    queryClient.prefetchQuery({
      queryKey: ["siswa-in-class", prefetchIdKelas],
      queryFn: async () => {
        const res = await GetSiswaIntoClass(prefetchIdKelas);
        return res.data;
      },
    });
  };

  // Invalidate cache
  const invalidateSiswaData = () => {
    queryClient.invalidateQueries({ queryKey: ["siswa-in-class"] });
  };

  return {
    // Raw data dari API
    rawDataSiswa,
    
    // Data yang sudah ditransformasi dengan use cases
    dataSiswa: transformedData,
    
    // Status query
    isLoading,
    isError,
    error,
    refetch,
    
    // Use case functions
    formatStudent,
    validateStudent,
    
    // Cache management
    prefetchSiswaData,
    invalidateSiswaData,
    
    // Metadata
    totalSiswa: transformedData.length,
    hasSiswa: transformedData.length > 0,
  };
};