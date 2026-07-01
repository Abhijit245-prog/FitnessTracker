import "./Chat.css";

export default function ChatMessage({ chat }) {

  const isUser = chat.role === "USER";

  return (

    <div
      className={`chat-row ${
        isUser ? "user-row" : "ai-row"
      }`}
    >

      {!isUser && (

        <div className="avatar ai-avatar">
          🤖
        </div>

      )}

      <div
        className={`chat-bubble ${
          isUser ? "user-bubble" : "ai-bubble"
        }`}
      >

        {chat.message}

      </div>

      {isUser && (

        <div className="avatar user-avatar">
          👤
        </div>

      )}

    </div>

  );

}