import { useState, useCallback, useEffect } from "react";
import { StudentFormData } from "@/types/student.types";
import { usePhotoUpload } from "./usePhotoUpload";
import { useNavigationWithProgress } from "../useNavigationWithProgress";
import { useDetailDataSiswa } from "../datasource/siswa/useDetailDataSiswa";
import { useStudentMutation } from "../mutation/data-siswa-mutation";
import { useParams } from "next/navigation";

const initialFormData: StudentFormData = {
  namaSiswa: "",
  emailSiswa: "",
  nisn: "",
  nis: "",
  jenisKelamin: "",
  tempatTanggalLahir: "",
  agama: "",
  noHp: "",
  alamat: "",
  namaAyah: "",
  namaIbu: "",
  angkatan: "",
  foto: null,
};

export const useStudentForm = () => {
  const router = useNavigationWithProgress();
  const params = useParams();

  const siswaId = params.siswa_id ? Number(params.siswa_id) : null;
  console.log(siswaId);
  const { detailDataSiswa, isLoadingDetailSiswa } = useDetailDataSiswa();
  const { updateStudentAsync, isUpdating } = useStudentMutation();

  const [formData, setFormData] = useState<StudentFormData>(initialFormData);
  const { fileState, handleFileChange, handleRemovePhoto } = usePhotoUpload();

  useEffect(() => {
    if (detailDataSiswa) {
      console.log("Loading student data:", detailDataSiswa);
      setFormData({
        namaSiswa: detailDataSiswa.namaSiswa || "",
        emailSiswa: detailDataSiswa.emailSiswa || "",
        nisn: detailDataSiswa.nisn || "",
        nis: detailDataSiswa.nis || "",
        jenisKelamin: detailDataSiswa.jenisKelamin || "",
        tempatTanggalLahir: detailDataSiswa.tempatTanggalLahir || "",
        agama: detailDataSiswa.agama || "",
        noHp: detailDataSiswa.noHp || "",
        alamat: detailDataSiswa.alamat || "",
        namaAyah: detailDataSiswa.namaAyah || "",
        namaIbu: detailDataSiswa.namaIbu || "",
        angkatan: detailDataSiswa.angkatan || "",
        foto: detailDataSiswa.foto || null,
      });
    }
  }, [detailDataSiswa]);

  const handleInputChange = useCallback(
    (field: keyof StudentFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleSelectChange = useCallback(
    (
      field: keyof StudentFormData,
      keys: string | Set<string> | { currentKey?: string }
    ) => {
      let value = "";
      if (typeof keys === "string") {
        value = keys;
      } else if (keys instanceof Set) {
        value = (Array.from(keys)[0] as string) || "";
      } else if (keys && "currentKey" in keys) {
        value = (keys.currentKey as string) || "";
      }

      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (!siswaId) {
        console.error("Student ID not found");
        return;
      }

      try {
        const finalData = {
          ...formData,
          foto: fileState.file || formData.foto,
        };

        await updateStudentAsync({ siswaId, data: finalData });
        router.back();
      } catch (error) {
        console.error("Failed to update student:", error);
      }
    },
    [formData, fileState.file, siswaId, updateStudentAsync, router]
  );

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleFileUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFileChange(file);
      }
    },
    [handleFileChange]
  );

  return {
    formData,
    fileState,
    isLoadingDetailSiswa,
    isSubmitting: isUpdating,
    handleInputChange,
    handleSelectChange,
    handleSubmit,
    handleBack,
    handleFileUpload,
    handleRemovePhoto,
  };
};
