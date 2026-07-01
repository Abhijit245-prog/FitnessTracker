import axios from "axios";

const API = "http://localhost:8080/api/goals";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
  },
});

export const getGoals = (userId) => {
  return axios.get(`${API}/${userId}`, authHeader());
};

export const addGoal = (goal) => {
  return axios.post(API, goal, authHeader());
};

export const completeGoal = (goalId) => {
  return axios.put(`${API}/${goalId}`, {}, authHeader());
};

export const deleteGoal = (goalId) => {
  return axios.delete(`${API}/${goalId}`, authHeader());
};