import { useCallback } from "react";
import { useDetailDataSiswa } from "@/hooks/datasource/siswa/useDetailDataSiswa";
import { usePDFExport } from "../usePdfExport";
import {
  UseStudentDetailModalProps,
  UseStudentDetailModalReturn,
} from "@/types/student-modal.types";

export const useStudentDetailModal = ({
  studentId,
}: UseStudentDetailModalProps): UseStudentDetailModalReturn => {
  const { detailDataSiswa, isLoadingDetailSiswa, isErrorDetailSiswa } =
    useDetailDataSiswa(studentId);
  const {
    isExporting: isExportingPDF,
    exportToPDF,
    error: exportError,
  } = usePDFExport();

  // Format date helper
  const formatDate = useCallback((dateString: string | null): string => {
    if (!dateString) return "-";

    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch (error) {
      console.error("Date formatting error:", error);
      return "-";
    }
  }, []);

  // Get photo URL helper
  const getPhotoUrl = useCallback((foto: string | null): string | null => {
    if (!foto) return null;

    const url_avatar = process.env.NEXT_PUBLIC_AVATAR_BASE_URL;
    return `${url_avatar}${foto}`;
  }, []);

  // Handle PDF export
  const handleExportPDF = useCallback(() => {
    if (!detailDataSiswa) {
      console.warn("No student data available for export");
      return;
    }

    const filename = `Detail_Siswa_${detailDataSiswa.namaSiswa.replace(/\s+/g, "_")}.pdf`;

    exportToPDF("student-detail-content", {
      filename,
      scale: 2,
      format: "a4",
      orientation: "portrait",
      onSuccess: () => {
        console.log("PDF exported successfully:", filename);
      },
      onError: (error) => {
        console.error("Failed to export PDF:", error);
      },
    });
  }, [detailDataSiswa, exportToPDF]);

  return {
    detailDataSiswa,
    isLoadingDetailSiswa,
    isErrorDetailSiswa,
    isExportingPDF,
    handleExportPDF,
    exportError,
    formatDate,
    getPhotoUrl,
  };
};
