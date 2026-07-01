import api from "./api";
import type { LoggedInUser } from "../context/AuthContext";

export async function registerUser(data: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}): Promise<LoggedInUser> {
  const response = await api.post("/api/auth/register", {
    first_name: data.firstName,
    last_name: data.lastName,
    email: data.email,
    password: data.password,
  });

  return {
    ...response.data.user,
    token: response.data.token,
  };
}

export async function loginUser(data: {
  email: string;
  password: string;
}): Promise<LoggedInUser> {
  const response = await api.post("/api/auth/login", data);
  return {
    ...response.data.user,
    token: response.data.token,
  };
}