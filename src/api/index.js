import axios from "axios";

const api = axios.create({
  baseURL: "https://movie-handler-api.onrender.com/api",
});

export default api;
