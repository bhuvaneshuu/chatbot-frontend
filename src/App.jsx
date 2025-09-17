import React, { useEffect, useRef, useState } from "react";
import ChatWindow from "./components/ChatWindow.jsx";
import ChatInput from "./components/ChatInput.jsx";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000/api";

export default function App() {
  const [sessionId, setSessionId] = useState("");
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const scrollRef = useRef(null);

  // Initialize session and fetch existing history
  useEffect(() => {
    async function start() {
      setError("");
      try {
        // Create session
        const res = await fetch(`${API_BASE}/session`, { method: "POST" });
        if (!res.ok) throw new Error(`Session init failed (${res.status})`);
        const data = await res.json();
        const sessionId = data.sessionId;
        setSessionId(sessionId);

        // Fetch history
        const historyRes = await fetch(`${API_BASE}/history/${sessionId}`);
        if (!historyRes.ok) throw new Error(`History fetch failed (${historyRes.status})`);
        const historyData = await historyRes.json();
        setMessages(historyData.messages || []);
      } catch (e) {
        console.error("Init error:", e);
        setError("Cannot reach backend. Check API_BASE and server status.");
      }
    }
    start();
  }, []);

  // Scroll to bottom on messages update
  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  // Send message to backend
  async function handleSend(text) {
    if (!text) return;
    if (!sessionId) {
      setError("No session. Backend might be down.");
      return;
    }
    setMessages((m) => [...m, { role: "user", content: text }]);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/chat/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, message: text })
      });
      if (!res.ok) throw new Error(`Chat failed (${res.status})`);
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.answer }]);
    } catch (e) {
      console.error("/chat/ask error", e);
      setMessages((m) => [...m, { role: "assistant", content: "[Error contacting backend]" }]);
      setError("Chat request failed. See console for details.");
    }
  }

  // Reset chat history
  async function handleReset() {
    if (!sessionId) return;
    setError("");
    try {
      const res = await fetch(`${API_BASE}/history/${sessionId}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Reset failed (${res.status})`);
      setMessages([]);
    } catch (e) {
      console.error("/history delete error", e);
      setError("Reset failed.");
    }
  }

  return (
    <div className="app">
      {error && (
        <div className="error" role="alert" style={{ color: "#b00020", margin: "8px" }}>
          {error}
        </div>
      )}
      <div className="chat-container" ref={scrollRef}>
        <ChatWindow messages={messages} />
      </div>
      <ChatInput onSend={handleSend} onReset={handleReset} />
    </div>
  );
}
