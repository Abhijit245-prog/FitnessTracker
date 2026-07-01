import { useEffect, useRef, useState } from "react";

import { sendMessage } from "../../services/aiService";

import ChatMessage from "./ChatMessage";

import "./Chat.css";

export default function ChatBox({

  userId,

  history,

}) {

  const [messages, setMessages] = useState(history);

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, loading]);

  async function send() {

    if (!message.trim()) return;

    const text = message;

    setMessages((prev) => [
      ...prev,
      {
        role: "USER",
        message: text,
      },
    ]);

    setMessage("");

    setLoading(true);

    try {

      const response =
        await sendMessage(userId, text);

      setMessages((prev) => [
        ...prev,
        {
          role: "AI",
          message: response.data,
        },
      ]);

    } catch {

      setMessages((prev) => [
        ...prev,
        {
          role: "AI",
          message:
            "Unable to contact AI Coach.",
        },
      ]);

    } finally {

      setLoading(false);

    }

  }

  return (

    <div className="chat-card">

      <div className="chat-header">

        🤖 AI Fitness Coach

      </div>

      <div className="chat-body">

        {messages.map((chat, index) => (

          <ChatMessage

            key={index}

            chat={chat}

          />

        ))}

        {loading && (

          <div className="typing">

            🤖 AI Coach is typing...

          </div>

        )}

        <div ref={bottomRef}></div>

      </div>

      <div className="chat-footer">

        <input

          className="chat-input"

          placeholder="Ask anything about fitness..."

          value={message}

          onKeyDown={(e) => {

            if (e.key === "Enter") {

              send();

            }

          }}

          onChange={(e) =>
            setMessage(e.target.value)
          }

        />

        <button

          className="send-btn"

          disabled={loading}

          onClick={send}

        >

          {loading ? "..." : "➤"}

        </button>

      </div>

    </div>

  );

}