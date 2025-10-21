import { Student } from "@/types/student.types";
import { BaseColumnConfig } from "@/types/table.types";

export const studentColumns: BaseColumnConfig<Student>[] = [
  { 
    key: 'namaSiswa', 
    label: 'Nama Siswa', 
    width: 200, 
  },
  { 
    key: 'nisn', 
    label: 'NISN', 
    width: 120,
  },
  { 
    key: 'nis', 
    label: 'NIS', 
    width: 120, 
  },
  { 
    key: 'jenisKelamin', 
    label: 'Jenis Kelamin', 
    width: 130, 
  },
  { 
    key: 'namaKelas', 
    label: 'Kelas', 
    width: 120, 
  },
  { 
    key: 'action', 
    label: 'Aksi', 
    width: 80, 
  },
];