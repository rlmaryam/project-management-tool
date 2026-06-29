import API from "./api";

// CREATE PROJECT

export const createProject = (data) => {
  return API.post("/projects", data);
};

// GET PROJECTS

export const getProjects = () => {
  return API.get("/projects");
};
