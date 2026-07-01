import api from "../../../services/api";

export const login = async (data) => {
    const response = await api.post("/Auth/login", data);
    return response.data;
};