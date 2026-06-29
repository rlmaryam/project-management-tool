import API from "./api";

// Register

export const registerUser = async (data) => {
  return await API.post("/auth/register", data);
};

// Login

export const loginUser = async (data) => {
  return await API.post("/auth/login", data);
};
