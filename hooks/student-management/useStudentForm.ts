import { useState, useCallback } from "react";
import { StudentFormData } from "@/types/student.types";
import { usePhotoUpload } from "./usePhotoUpload";
import { useNavigationWithProgress } from "../useNavigationWithProgress";
import { useDetailDataSiswa } from "../datasource/siswa/useDetailDataSiswa";

export const useStudentForm = () => {
  const router = useNavigationWithProgress();
  const {detailDataSiswa} = useDetailDataSiswa();
  
  const [formData, setFormData] = useState<StudentFormData>({
    namaSiswa: detailDataSiswa ? detailDataSiswa.namaSiswa : "",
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
  });

  const { fileState, handleFileChange, handleRemovePhoto } = usePhotoUpload();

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

  const handleSubmit = useCallback((e : React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
     
    const finalData = {
      ...formData,
      foto: fileState.file,
    };
    console.log("Student data to update:", finalData);
    alert("Form submitted! Check console for data.");
    // TODO: Implement API submission
  }, [formData, fileState.file]);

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
    handleInputChange,
    handleSelectChange,
    handleSubmit,
    handleBack,
    handleFileUpload,
    handleRemovePhoto,
  };
};
