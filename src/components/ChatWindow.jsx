import React from "react";

export default function ChatWindow({ messages }) {
  return (
    <div className="chat-window">
      {messages.map((m, idx) => (
        <div key={idx} className={`msg ${m.role}`}>
          <div className="bubble">{m.content}</div>
        </div>
      ))}
    </div>
  );
}


