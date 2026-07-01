import axios from "axios";

const API = "http://localhost:8080/api/ai";

export function sendMessage(userId, message) {

    const token = localStorage.getItem("token");

    return axios.post(
        `${API}/chat/${userId}`,
        { message },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
}