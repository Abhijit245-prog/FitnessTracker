import axios from "axios";

const API = "http://localhost:8080/api/calendar";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
  },
});

export const getCalendar = (userId) => {
  return axios.get(`${API}/${userId}`, authHeader());
};