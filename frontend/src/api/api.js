import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
});

const getStoredToken = () => {
    const token =
        localStorage.getItem("access") ||
        localStorage.getItem("token") ||
        sessionStorage.getItem("access") ||
        sessionStorage.getItem("token");

    return token
        ? token.replace(/^Bearer\s+/i, "").trim()
        : "";
};

api.interceptors.request.use(
    (config) => {
        const token = getStoredToken();

        if (token) {
            config.headers = {
                ...config.headers,
                Authorization: `Bearer ${token}`,
            };
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export { getStoredToken };

export default api;