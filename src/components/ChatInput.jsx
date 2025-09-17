import React, { useState } from "react";

export default function ChatInput({ onSend, onReset }) {
  const [text, setText] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
  }

  return (
    <form className="chat-input" onSubmit={submit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask about the latest news..."
      />
      <button type="submit">Send</button>
      <button type="button" onClick={onReset}>
        Reset
      </button>
    </form>
  );
}


