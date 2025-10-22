import { Student } from "./student.types";

export interface UseStudentDetailModalProps {
  studentId: number | null;
}

export interface UseStudentDetailModalReturn {
  detailDataSiswa: Student;
  isLoadingDetailSiswa: boolean;
  isErrorDetailSiswa: boolean;
  isExportingPDF: boolean;
  handleExportPDF: () => void;
  exportError: Error | null;
  formatDate: (dateString: string | null) => string;
  getPhotoUrl: (foto: string | null) => string | null;
}

export interface MainStudentDetailContentProps {
  detailDataSiswa: any;
  formatDate: (dateString: string | null) => string;
  getPhotoUrl: any;
  onClose: () => void;
  handleExportPDF: () => void;
  isExportingPDF: boolean;
}
