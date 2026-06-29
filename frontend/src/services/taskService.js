import API from "./api";

// CREATE TASK

export const createTask = (data) => {
  return API.post("/tasks", data);
};

// GET TASKS

export const getTasks = (projectId) => {
  return API.get(`/tasks/${projectId}`);
};

// UPDATE TASK

export const updateTask = (id, data) => {
  return API.put(`/tasks/${id}`, data);
};

// DELETE TASK

export const deleteTask = (id) => {
  return API.delete(`/tasks/${id}`);
};
