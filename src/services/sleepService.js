import axios from "axios";

const API = "http://localhost:8080/api/sleep";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
  },
});

export const addSleep = (data) => {
  return axios.post(API, data, authHeader());
};

export const getSleepHistory = (userId) => {
  return axios.get(`${API}/${userId}`, authHeader());
};

export const getAverageSleep = (userId) => {
  return axios.get(`${API}/average/${userId}`, authHeader());
};

export const deleteSleep = (id) => {
  return axios.delete(`${API}/${id}`, authHeader());
};