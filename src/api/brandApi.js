import api from "./axiosInstance";

export const getBrands = async () => {
  const res = await api.get("/brands");
  return res.data.data;
};