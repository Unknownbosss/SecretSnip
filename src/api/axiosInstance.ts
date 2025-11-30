import axios from "axios";
const API_URL = import.meta.env.VITE_BASE_URL;

if (!API_URL) {
  console.warn("VITE_BASE_URL is not set. API calls may fail.");
}

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
