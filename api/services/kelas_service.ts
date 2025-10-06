import api from "@/libs/axios";

export const GetKelasIteach = async () => {
    try {
        const response = await api.get(`/classroom/iteach`);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}