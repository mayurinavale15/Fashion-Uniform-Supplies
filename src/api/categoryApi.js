import api from "./axiosInstance";

export const getCategories = async () => {
  const res = await api.get("/categories");
  return res.data.data;
};

// existing generic upload route use kar rahe hain
export const uploadCategoryImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await api.post("/upload/categories", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data.data.url; // 👈 "url" key hai, "imageUrl" nahi
};

export const createCategory = async (formData) => {
  const res = await api.post("/categories", {
    name: formData.name,
    description: formData.description,
    image: formData.image || "",
    status: formData.status,
  });
  return res.data.data;
};

export const updateCategory = async (id, formData) => {
  const res = await api.put(`/categories/${id}`, {
    name: formData.name,
    description: formData.description,
    image: formData.image || "",
    status: formData.status,
  });
  return res.data.data;
};

export const deleteCategory = async (id) => {
  const res = await api.delete(`/categories/${id}`);
  return res.data;
};

export const getPublicCategories = async () => {
  const res = await api.get("/categories/public");
  return res.data.data;
};