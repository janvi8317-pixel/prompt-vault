import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const getAssetUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  const apiRoot = String(client.defaults.baseURL).replace(/\/api\/?$/, "");
  return `${apiRoot}${path.startsWith("/") ? path : `/${path}`}`;
};

client.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem("token")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event("promptvault:unauthorized"));
    }
    return Promise.reject(error);
  }
);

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
