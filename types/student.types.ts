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

export type InputChangeHandler = (field: keyof StudentFormData, value: string) => void
export type SelectChangeHandler = (field: keyof StudentFormData, keys: SharedSelection) => void