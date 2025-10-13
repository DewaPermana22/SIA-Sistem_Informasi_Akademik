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