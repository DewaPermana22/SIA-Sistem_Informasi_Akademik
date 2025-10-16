import { StudentRowTable } from "@/types/student.types";

export class ValidateStudentUseCase {
  execute(student: Partial<StudentRowTable>): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (!student.namaSiswa?.trim()) {
      errors.push("Nama siswa wajib diisi");
    }

    if (!student.emailSiswa?.trim()) {
      errors.push("Email siswa wajib diisi");
    } else if (!this.isValidEmail(student.emailSiswa)) {
      errors.push("Format email tidak valid");
    }

    if (!student.jenisKelamin) {
      errors.push("Jenis kelamin wajib dipilih");
    }

    if (!student.namaKelas?.trim()) {
      errors.push("Kelas wajib dipilih");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
