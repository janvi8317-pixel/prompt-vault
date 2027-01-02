import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const api = async (url, options = {}) => {
  const { body, ...config } = options;
  const data = config.data ?? (typeof body === "string" ? JSON.parse(body) : body);
  return client.request({ url, ...config, data });
};

api.get = (url, config) => client.get(url, config);
api.post = (url, data, config) => client.post(url, data, config);
api.put = (url, data, config) => client.put(url, data, config);
api.delete = (url, config) => client.delete(url, config);

export default api;
