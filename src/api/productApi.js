import api from "./axiosInstance";

export const getProducts = async ({
  page = 1,
  limit = 20,
  search = "",
  category = "All Categories",
  brand = "",
  status = "",
} = {}) => {
  const res = await api.get("/products", {
    params: {
      page,
      limit,
      ...(search.trim() && {
        search: search.trim(),
      }),
      ...(category !== "All Categories" && {
        category,
      }),
      ...(brand.trim() && {
        brand: brand.trim(),
      }),
      ...(status && {
        status,
      }),
    },
  });

  return res.data;
};

// Used when pagination/meta information is required
export const getAdminProducts = async () => {
  const res = await api.get("/products");
  return res.data;
};

export const uploadProductImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await api.post("/upload/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data.data.url;
};

export const createProduct = async (payload) => {
  const res = await api.post("/products", payload);
  return res.data.data;
};

export const updateProduct = async (id, payload) => {
  const res = await api.put(`/products/${id}`, payload);
  return res.data.data;
};

export const deleteProduct = async (id) => {
  const res = await api.delete(`/products/${id}`);
  return res.data;
};

export const getPublicProducts = async ({
  page = 1,
  limit = 20,
  search = "",
  category = "all",
  brand = "",
} = {}) => {
  const response = await api.get("/products/public", {
    params: {
      page,
      limit,
      ...(search.trim() && {
        search: search.trim(),
      }),
      ...(category !== "all" && {
        category,
      }),
      ...(brand.trim() && {
        brand: brand.trim(),
      }),
    },
  });

  return response.data;
};

export const getPublicProductById = async (id) => {
  const res = await api.get(`/products/public/${id}`);
  return res.data.data;
};
