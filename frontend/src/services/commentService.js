import API from "./api";

// Add Comment

export const createComment = (data) => {
  return API.post("/comments", data);
};

// Get Comments

export const getComments = (taskId) => {
  return API.get(`/comments/${taskId}`);
};
