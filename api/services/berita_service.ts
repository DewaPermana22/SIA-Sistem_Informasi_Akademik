import api from "@/libs/axios";

export const fetchBeritaSaya = async () => {
    try {
        const response = await api.get(`/news/mynews/list`);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}