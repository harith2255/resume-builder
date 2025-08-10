import axios from "axios";
import { BASE_URL } from "./apiPaths";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request interceptor
// In your axiosInstance.js file, add this to the request interceptor:
axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    // Special handling for file uploads
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"]; // Let browser set it
      config.timeout = 60000; // 60 seconds for file uploads
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status; // ✅ Safe optional chaining

    if (status === 401) {
      window.location.href = "/";
    } else if (status === 500) {
      console.error("Server error");
    } else if (status === 408) {
      console.error("Request timeout");
    } else if (!status) {
      // This means error.response is undefined
      console.error("Network error or no response from server:", error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
