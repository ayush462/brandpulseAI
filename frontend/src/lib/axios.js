import axios from "axios";
import { getErrorMessage } from "@/utils/error.utils.js";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    try {
      const auth = JSON.parse(
        localStorage.getItem("brandpulse-auth") || "null"
      );

      const token = auth?.state?.token;

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // Ignore invalid persisted authentication data.
    }

    return config;
  },

  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const status = error.response?.status;

    const url = error.config?.url || "";

    const isAuthRequest =
      url.includes("/auth/login") ||
      url.includes("/auth/register");

    if (status === 401 && !isAuthRequest) {
      const { useAuthStore } = await import(
        "@/store/auth.store.js"
      );

      useAuthStore.getState().logout();
    }

    return Promise.reject(error);
  }
);

export default api;