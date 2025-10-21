"use client";

import {
  addSiswaToClass,
  addSiswaToClassParams,
  removeSiswaFromClass,
  updateSiswa,
} from "@/application/services/siswa_service";
import { StudentFormData } from "@/types/student.types";
import { addToast } from "@heroui/toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useStudentMutation = (idKelas?: number) => {
  const queryClient = useQueryClient();

  // CREATE
  const addSiswaMutation = useMutation({
    mutationFn: async (data: addSiswaToClassParams) => {
      if (!idKelas || idKelas <= 0) {
        throw new Error("ID Kelas tidak valid");
      }
      const res = await addSiswaToClass(data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["siswa-in-class", idKelas],
      });
    },
  });

  // UPDATE
  const updateStudentMutation = useMutation({
    mutationFn: ({
      siswaId,
      data,
    }: {
      siswaId: number;
      data: StudentFormData;
    }) => updateSiswa(siswaId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students", idKelas] });
      queryClient.invalidateQueries({ queryKey: ["student-detail"] });
      addToast({
        title: "Berhasil!",
        description: "Data siswa berhasil diperbarui",
        color: "success",
        isClosing: true,
      });
    },
    onError: (error) => {
      console.error("Error updating student:", error);
      addToast({
        title: "Gagal!",
        description: "Data siswa gagal diperbarui",
        color: "danger",
        isClosing: true,
      });
    },
  });

  // DELETE
  const deleteStudentMutation = useMutation({
    mutationFn: async (studentId: number) => {
      if (!studentId) throw new Error("Student ID tidak valid");
      return await removeSiswaFromClass(studentId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["siswa-in-class"],
      });
      queryClient.invalidateQueries({
        queryKey: ["siswa-in-class", idKelas],
      });
    },
    onError: (error) => {
      console.error("Gagal menghapus siswa:", error);
    },
  });

  return {
    addSiswaAsync: addSiswaMutation.mutateAsync,
    deleteStudentAsync: deleteStudentMutation.mutateAsync,
    updateStudentAsync: updateStudentMutation.mutateAsync,
    isUpdating: updateStudentMutation.isPending,
    isLoading: addSiswaMutation.isPending || deleteStudentMutation.isPending,
    isAdding: addSiswaMutation.isPending,
    isDeleting: deleteStudentMutation.isPending,
    isSuccess: addSiswaMutation.isSuccess || deleteStudentMutation.isSuccess,
    isError: addSiswaMutation.isError || deleteStudentMutation.isError,
    error: addSiswaMutation.error || deleteStudentMutation.error,
    
    reset: () => {
      addSiswaMutation.reset();
      deleteStudentMutation.reset();
    },
  };
};
