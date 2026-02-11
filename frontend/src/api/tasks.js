import { api } from "./client";

export async function listTasks({ q = "", status = "" } = {}) {
  const params = {};
  if (q) params.q = q;
  if (status) params.status = status;
  const res = await api.get("/tasks", { params });
  return res.data;
}

export async function createTask(payload) {
  const res = await api.post("/tasks", payload);
  return res.data;
}

export async function updateTask(id, payload) {
  const res = await api.put(`/tasks/${id}`, payload);
  return res.data;
}

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`);
}
