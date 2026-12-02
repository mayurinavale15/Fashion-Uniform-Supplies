export const success = (res, statusCode, message, data = null, meta = null) => {
  const response = { success: true, message };
  if (data !== null) response.data = data;
  if (meta !== null) response.meta = meta;
  return res.status(statusCode).json(response);
};

export const error = (res, statusCode, message) => {
  return res.status(statusCode).json({ success: false, message });
};