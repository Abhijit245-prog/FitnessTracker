import axios from "axios";

const API = "http://localhost:8080/api/dashboard";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const getDashboard = (userId) => {
  return axios.get(`${API}/${userId}`, authHeader());
};