import axios from "axios";

const API = "http://localhost:8080/api/streak";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const getWorkoutStreak = (userId) => {
  return axios.get(`${API}/${userId}`, authHeader());
};