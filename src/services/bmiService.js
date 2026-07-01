import axios from "axios";

const API = "http://localhost:8080/api/bmi";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
  },
});

export const calculateBMI = (data) => {
  return axios.post(API, data, authHeader());
};

export const getBMIHistory = (userId) => {
  return axios.get(`${API}/${userId}`, authHeader());
};

export const deleteBMI = (id) => {
  return axios.delete(`${API}/${id}`, authHeader());
};