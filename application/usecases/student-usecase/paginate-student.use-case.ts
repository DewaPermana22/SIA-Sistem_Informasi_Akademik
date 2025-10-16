import { StudentRowTable } from "@/types/student.types";

export class PaginateStudentsUseCase {
  async execute(
    students: StudentRowTable[],
    page: number,
    itemsPerPage: number
  ): Promise<StudentRowTable[]> {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return students.slice(start, end);
  }

  getTotalPages(totalItems: number, itemsPerPage: number): number {
    return Math.ceil(totalItems / itemsPerPage);
  }
}
