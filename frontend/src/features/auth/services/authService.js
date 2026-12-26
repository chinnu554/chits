import apiRequest from "../../../services/apiRequest.js";

export const authService = {
  login: (credentials) => apiRequest.post("/user/login", credentials),

  registerUser: (userData) => apiRequest.post("/user/register", userData),

  me: () => apiRequest.get("/user/me"),
  
  getUserByUsername: (username) => apiRequest.get(`/user/${username}`),
};
