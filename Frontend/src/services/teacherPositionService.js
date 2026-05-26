import api from "./api";

export const getTeacherPositions = () => api.get("/teacher-positions");

export const createTeacherPosition = (payload) => api.post("/teacher-positions", payload);

