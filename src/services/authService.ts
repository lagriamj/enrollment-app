import axios from "../utils/axios";

export interface AuthPayload {
  email: string;
  password: string;
  name?: string;
  role?: "admin" | "parent";
}

export const login = (data: AuthPayload) =>
  axios.post("/login", data).then((res) => res.data);

export const register = (data: AuthPayload) =>
  axios.post("/register", data).then((res) => res.data);

export const logout = () => axios.post("/logout");    