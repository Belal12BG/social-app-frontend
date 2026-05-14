import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://social-app-backend-production-0156.up.railway.app/api",
  withCredentials: true,
});

export default axiosInstance;
