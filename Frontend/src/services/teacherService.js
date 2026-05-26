import api from "./api";

export const getTeachers = (params) => api.get("/teachers", { params });

export const createTeacher = (payload) => api.post("/teachers", payload);

