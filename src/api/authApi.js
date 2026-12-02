import api from "./axiosInstance";

export const loginApi = async (loginData) => {
  const response = await api.post("/auth/login", loginData);
  return response.data;
};

export const getProfileApi = async () => {
  const response = await api.get("/auth/profile");
  return response.data;
};

export const logoutApi = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

export const forgotPasswordApi = async (email) => {
  const response = await api.post("/auth/forgot-password", { email });
  return response.data;
};

export const resetPasswordApi = async (token, password) => {
  const response = await api.post(`/auth/reset-password/${token}`, { password });
  return response.data;
};

export const changePasswordApi = async (currentPassword, newPassword) => {
  const response = await api.post("/auth/change-password", { currentPassword, newPassword });
  return response.data;
};