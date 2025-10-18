import { Student } from "@/types/student.types";
import { BaseColumnConfig } from "@/types/table.types";
import { renderStudentCell } from "../table-cells/students/student-table-cells";

export const studentColumns: BaseColumnConfig<Student>[] = [
  { 
    key: 'namaSiswa', 
    label: 'Nama Siswa', 
    width: 200,
    renderCell: renderStudentCell 
  },
  { 
    key: 'nisn', 
    label: 'NISN', 
    width: 120,
    renderCell: renderStudentCell 
  },
  { 
    key: 'nis', 
    label: 'NIS', 
    width: 120,
    renderCell: renderStudentCell 
  },
  { 
    key: 'jenisKelamin', 
    label: 'Jenis Kelamin', 
    width: 130,
    renderCell: renderStudentCell 
  },
  { 
    key: 'namaKelas', 
    label: 'Kelas', 
    width: 120,
    renderCell: renderStudentCell 
  },
  { 
    key: 'action', 
    label: 'Aksi', 
    width: 80,
    renderCell: renderStudentCell 
  },
];