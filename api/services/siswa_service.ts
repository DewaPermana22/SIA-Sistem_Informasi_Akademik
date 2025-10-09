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