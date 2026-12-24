import api from "@/lib/axios";

export const register = async (data) => {
  const response = await api.post("/auth/register", data);

  return response.data.data;
};

export const login = async (data) => {
  const response = await api.post("/auth/login", data);

  return response.data.data;
};

export const getMe = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};