import axios from "axios";

const api = axios.create({
  baseURL: "https://myhotels-v7p5.onrender.com",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        await axios.post(
          "http://localhost:3000/refresh",
          {},
          { withCredentials: true },
        );

        return api(originalRequest);
      } catch {
        window.location.replace("/auth/login");
      }
    }

    return Promise.reject(error);
  },
);

export default api;
