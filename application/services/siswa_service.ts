import api from "@/libs/axios";

export const GetSiswaIntoClass = async (classroomId: number) => {
    try {
        const response = await api.get(`/student/classroom/${classroomId}`);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export interface addSiswaToClassParams {
    username: string;
    email: string;
    kelasId: number;
}

export const addSiswaToClass = async ({ username, email, kelasId }: addSiswaToClassParams) => {
    try {
        const response = await api.post(`/student`, {
            username,
            email,
            kelasId
        });
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const detailSiswa = async (studentId: number) => {
    try {
        const response = await api.get(`/student/detail/${studentId}`);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const updateSiswa = async (studentId: number, updateData: any) => {
    try {
        const response = await api.put(`/student/${studentId}`, updateData, {
            headers : {
                'Content-Type' : 'multipart/form-data'
            },
            transformRequest: (data, headers) => {
                const formData = new FormData();
                for (const key in data) {
                    formData.append(key, data[key]);
                }
                return formData;
            }
        });
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const removeSiswaFromClass = async (studentId: number) => {
    try {
        const response = await api.delete(`/student/${studentId}`);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}