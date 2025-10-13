import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE } from "@/libs/constant/EditSiswa";
import { FileUploadState } from "@/types/student.types";
import { useState, useCallback } from "react";


export const usePhotoUpload = () => {
  const [fileState, setFileState] = useState<FileUploadState>({
    previewUrl: "",
    file: null,
  });

  const validateFile = useCallback((file: File): boolean => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      alert("Format file tidak didukung. Gunakan JPG, PNG, atau WebP.");
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      alert("Ukuran file maksimal 5MB");
      return false;
    }

    return true;
  }, []);

  const handleFileChange = useCallback(
    (file: File) => {
      if (!validateFile(file)) return;

      const reader = new FileReader();
      reader.onloadend = () => {
        setFileState({
          file,
          previewUrl: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    },
    [validateFile]
  );

  const handleRemovePhoto = useCallback(() => {
    setFileState({
      file: null,
      previewUrl: "",
    });
  }, []);

  return {
    fileState,
    handleFileChange,
    handleRemovePhoto,
  };
};
