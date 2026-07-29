import api from "./axios";

export const getOwnerDashboard = () => api.get("/dashboard/owner");

export const getManagerDashboard = () => api.get("/dashboard/manager");

export const getEmployeeDashboard = () => api.get("/dashboard/employee");
