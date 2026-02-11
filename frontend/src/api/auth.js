import { api } from "./client";

export async function registerUser(payload) {
  const res = await api.post("/auth/register", payload);
  return res.data; // {token, user}
}

export async function loginUser(payload) {
  const res = await api.post("/auth/login", payload);
  return res.data; // {token, user}
}

export async function fetchProfile() {
  const res = await api.get("/user/profile");
  return res.data;
}
