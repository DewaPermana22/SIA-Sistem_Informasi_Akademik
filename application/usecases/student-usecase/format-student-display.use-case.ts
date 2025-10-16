import { StudentRowTable } from "@/types/student.types";

export class FormatStudentDisplayUseCase {
  execute(student: StudentRowTable): {
    displayName: string;
    displayPhone: string;
    displayNISN: string;
    displayNIS: string;
    fullAddress: string;
  } {
    return {
      displayName: student.namaSiswa || "Tidak ada nama",
      displayPhone: this.formatPhone(student.noHp),
      displayNISN: student.nisn || "-",
      displayNIS: student.nis || "-",
      fullAddress: this.formatAddress(student),
    };
  }

  private formatPhone(phone: string): string {
    if (!phone || phone === "Nomor HP tidak tersedia") {
      return "-";
    }

    // Format: 0812-3456-7890
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length >= 10) {
      return cleaned.replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3");
    }
    return phone;
  }

  private formatAddress(student: StudentRowTable): string {
    const parts = [student.alamat];

    if (student.tempatTanggalLahir) {
      parts.push(`TTL: ${student.tempatTanggalLahir}`);
    }

    return parts.filter(Boolean).join(", ");
  }
}
