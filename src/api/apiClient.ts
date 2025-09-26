import axios, { type AxiosResponse } from "axios";

// Create Axios instance
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
    timeout: 10000,
});

// Request interceptor
apiClient.interceptors.request.use(
    (config: any) => {
        // Example: attach token from localStorage or Redux
        const token = localStorage.getItem("token");
        if (token && config.headers) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        config.headers["x-tenant-id"] = 1;
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
    async (response: AxiosResponse) => {
        // You can normalize response here if needed
        return response.data; // only return the data
    },
    (error) => {
        // Standard error handling
        if (!error.response) {
            // Network error
            return Promise.reject({
                message: "Network error. Please try again.",
            });
        }

        const status = error.response.status;
        let message = error.response.data?.message || "Something went wrong";

        if (status === 401) {
            message = "Unauthorized. Please login.";
            // Optional: logout user globally
        } else if (status === 403) {
            message = "Forbidden. You do not have access.";
        }

        return Promise.reject({ status, message });
    }
);

export default apiClient;
