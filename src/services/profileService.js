import axios from "axios";

const API = "http://localhost:8080/api/profile";

function getAuthConfig() {
  const token = localStorage.getItem("token");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
}

export function getProfile(userId) {
  return axios.get(`${API}/${userId}`, getAuthConfig());
}

export function updateProfile(userId, profile) {
  return axios.put(
    `${API}/${userId}`,
    profile,
    getAuthConfig()
  );
}