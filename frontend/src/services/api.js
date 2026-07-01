import axios from "axios";
import { getUserId } from "../hooks/useUserId.js";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050/api";

export const api = axios.create({
  baseURL,
  timeout: 20000,
});

api.interceptors.request.use((config) => {
  config.headers["x-user-id"] = getUserId();
  return config;
});

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message =
      err.response?.data?.message ||
      err.message ||
      "Something went wrong. Please try again.";
    return Promise.reject(new Error(message));
  },
);

// ---- Cars ----
export const fetchCars = (params) => api.get("/cars", { params });
export const fetchCarById = (id) => api.get(`/cars/${id}`);
export const fetchFilterMeta = () => api.get("/cars/meta/filters");

// ---- Recommendation ----
export const getRecommendations = (preferences) =>
  api.post("/recommend", preferences);

// ---- Compare ----
export const compareCars = (carIds) => api.post("/compare", { carIds });

// ---- Chat ----
export const sendChatMessage = (message, history) =>
  api.post("/chat", { message, history });

// ---- Shortlist ----
export const getShortlist = () => api.get("/shortlist");
export const addShortlist = (carId, note) =>
  api.post("/shortlist", { carId, note });
export const removeShortlist = (id) => api.delete(`/shortlist/${id}`);

// ---- Search History ----
export const getSearchHistory = () => api.get("/search-history");

export default api;
