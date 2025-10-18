import api from "@/libs/axios";

interface GetSiswaIntoClassParams {
  classroomId: number;
  page: number;
  limit: number;
  query?: string;
}

export const GetSiswaIntoClass = async (params: GetSiswaIntoClassParams) => {
  const { classroomId, page, limit, query = "" } = params;

  if (!classroomId || classroomId <= 0) {
    throw new Error("Classroom ID is required and must be greater than 0");
  }

  try {
    const searchParams = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });

    if (query.trim()) {
      searchParams.append("query", query.trim());
    }

    const response = await api.get(
      `/student/classroom/${classroomId}?${searchParams.toString()}`
    );
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export interface addSiswaToClassParams {
  username: string;
  email: string;
  kelasId: number;
}

export const addSiswaToClass = async ({
  username,
  email,
  kelasId,
}: addSiswaToClassParams) => {
  try {
    const response = await api.post(`/student`, {
      username,
      email,
      kelasId,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const detailSiswa = async (studentId: number) => {
  try {
    const response = await api.get(`/student/detail/${studentId}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const updateSiswa = async (studentId: number, updateData: any) => {
  try {
    const response = await api.put(`/student/${studentId}`, updateData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      transformRequest: (data, headers) => {
        const formData = new FormData();
        for (const key in data) {
          formData.append(key, data[key]);
        }
        return formData;
      },
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const removeSiswaFromClass = async (studentId: number) => {
  try {
    const response = await api.delete(`/student/${studentId}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
