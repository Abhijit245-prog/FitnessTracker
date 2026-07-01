import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import ChatBox from "../components/ai/ChatBox";
import ChatInput from "../components/ai/ChatInput";

import { sendMessage } from "../services/aiService";
import "../components/ai/AIChat.css";

export default function AIChat() {

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Hello! I'm your AI Fitness Coach. Ask me anything about workouts, nutrition, BMI or sleep."
    }
  ]);

  const [loading, setLoading] = useState(false);

  async function handleSend(message) {

    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message
    };

    setMessages(prev => [...prev, userMessage]);

    setLoading(true);
try {

    const userId = localStorage.getItem("userId");

    const response = await sendMessage(userId, message);

    setMessages(prev => [
        ...prev,
        {
            sender: "ai",
            text: response.data
        }
    ]);

} catch (e) {

    console.error(e);

    if (e.response) {
        console.log("Status:", e.response.status);
        console.log("Data:", e.response.data);
    }

    setMessages(prev => [
        ...prev,
        {
            sender: "ai",
            text: "⚠️ " + (e.response?.data || "Unable to connect to AI server.")
        }
    ]);
}


    setLoading(false);

  }

  return (

    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="ai-container">

          <h2>🤖 AI Fitness Coach</h2>

          <ChatBox
            messages={messages}
            loading={loading}
          />

          <ChatInput
            onSend={handleSend}
          />

        </div>

      </div>

    </div>

  );

}