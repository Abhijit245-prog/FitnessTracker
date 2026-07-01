import axios from "axios";

const API = "http://localhost:8080/api/workouts";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
  },
});

export const getWorkouts = (userId) => {
  return axios.get(`${API}/${userId}`, authHeader());
};

export const addWorkout = (workout) => {
  return axios.post(API, workout, authHeader());
};

export const deleteWorkout = (id) => {
  return axios.delete(`${API}/${id}`, authHeader());
};