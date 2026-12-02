export const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http") || path.startsWith("blob:")) return path;
  return `${import.meta.env.VITE_API_URL.replace("/api/v1", "")}${path}`;
};