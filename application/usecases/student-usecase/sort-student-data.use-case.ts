import { StudentRowTable } from "@/types/student.types";

export class SortStudentsUseCase {
  execute(
    students: StudentRowTable[],
    sortBy: keyof StudentRowTable,
    direction: "asc" | "desc" = "asc"
  ): StudentRowTable[] {
    return [...students].sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];

      if (aValue === null || aValue === undefined) return 1;
      if (bValue === null || bValue === undefined) return -1;

      const comparison = String(aValue).localeCompare(String(bValue), "id", {
        numeric: true,
        sensitivity: "base",
      });

      return direction === "asc" ? comparison : -comparison;
    });
  }
}
