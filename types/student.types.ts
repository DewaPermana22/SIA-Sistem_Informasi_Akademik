import { SharedSelection } from "@heroui/system";

export interface StudentFormData {
  namaSiswa: string;
  emailSiswa: string;
  nisn: string;
  nis: string;
  jenisKelamin: string;
  tempatTanggalLahir: string;
  agama: string;
  noHp: string;
  alamat: string;
  namaAyah: string;
  namaIbu: string;
  angkatan: string;
  foto: File | null;
}

export interface FileUploadState {
  previewUrl: string;
  file: File | null;
}

export interface StudentFormContextType {
  formData: StudentFormData;
  handleInputChange: (field: keyof StudentFormData, value: string) => void;
  handleSelectChange: (
    field: keyof StudentFormData
  ) => (keys: Set<string> | string) => void;
  fileState: FileUploadState;
  handleFileChange: (file: File) => void;
  handleRemovePhoto: () => void;
  handleSubmit: (e: React.FormEvent) => void;
  handleBack: () => void;
}

export type InputChangeHandler = (
  field: keyof StudentFormData,
  value: string
) => void;
export type SelectChangeHandler = (
  field: keyof StudentFormData,
  keys: SharedSelection
) => void;

export type StudentRowTable = {
  id: number;
  siswaId: number;
  kelasId: number;
  angkatan: number;
  foto: string | null;
  nisn: string | null;
  nis: string | null;
  jenisKelamin: string;
  alamat: string;
  noHp: string;
  email: string;
  tempatTanggalLahir: string | null;
  agama: string | null;
  namaAyah: string | null;
  namaIbu: string | null;
  createdAt: string;
  updatedAt: string;
  namaSiswa: string;
  emailSiswa: string;
  namaKelas: string;
  action: string;
};

export type StudentColumnTable = {
  key: keyof StudentRowTable;
  label: string;
  sortable?: boolean;
  width?: import("@react-types/table").ColumnSize | null;
};

export interface StudentTableProps {
  columns: StudentColumnTable[];
  rows: StudentRowTable[];
  isLoading?: boolean;
  onRowAction?: (row: StudentRowTable) => void;
  functionRefresh: () => void;
}
