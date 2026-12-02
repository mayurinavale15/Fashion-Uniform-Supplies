import api from "./axiosInstance";

export const createContactRequest = async (data) => {
  const response = await api.post("/contact-requests", data);

  return response.data;
};

export const getContactRequests = async (params = {}) => {
  const response = await api.get("/contact-requests", {
    params,
  });

  return response.data;
};

export const getContactRequestById = async (id) => {
  const response = await api.get(`/contact-requests/${id}`);

  return response.data;
};

export const updateContactRequestStatus = async (id, status) => {
  const response = await api.patch(`/contact-requests/${id}/status`, {
    status,
  });

  return response.data;
};

export const deleteContactRequest = async (id) => {
  const response = await api.delete(`/contact-requests/${id}`);

  return response.data;
};
