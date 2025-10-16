import { StudentRowTable } from "@/types/student.types";

export class FilterStudentUseCase {
  execute(students: StudentRowTable[], query: string): StudentRowTable[] {
    if (!query) return students;

    const normalizedQuery = query.toLowerCase().trim();

    return students.filter((student) => {
      const searchableFields = [
        student.namaSiswa,
        student.nisn,
        student.nis,
        student.namaKelas,
        student.emailSiswa,
      ];

      return searchableFields.some((field) =>
        field?.toLowerCase().includes(normalizedQuery)
      );
    });
  }
}
