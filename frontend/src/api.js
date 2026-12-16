import axios from "axios";

const API = axios.create({
  baseURL: "https://patient-admission-app-kuji.onrender.com/api",
});

export const getOptions = () => API.get("/options");

export const getPatients = (filters = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([k, v]) => {
    if (v) params.append(k, v);
  });
  return API.get(`/patients?${params.toString()}`);
};

export const createPatient = (data) => API.post("/patients", data);
export const updatePatient = (id, data) => API.put(`/patients/${id}`, data);
export const deletePatient = (id) => API.delete(`/patients/${id}`);
export const dischargePatient = (id) => API.patch(`/patients/${id}/discharge`);

