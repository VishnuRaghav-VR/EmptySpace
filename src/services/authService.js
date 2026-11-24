import api from "../api/axios";

export const loginUser = async ({ email, password }) => {
  const credentials = new URLSearchParams({ username: email, password });
  const response = await api.post("/login", credentials);
  return response.data;
};

export const registerUser = async (data) => {
  const response = await api.post("/signup", data);
  return response.data;
};