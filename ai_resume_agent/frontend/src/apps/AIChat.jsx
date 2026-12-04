import { useState, useEffect, useRef } from "react";
import api from "../services/api";
import TypingText from "../components/TypingText";

export default function AIChat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatContainerRef = useRef(null);
  const chatContentRef = useRef(null);

  const scrollToBottom = (smooth = false) => {
    const container = chatContainerRef.current;
    if (!container) return;

    if (smooth) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    } else {
      container.scrollTop = container.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom(true);
  }, [messages, loading]);

  useEffect(() => {
    const contentEl = chatContentRef.current;
    const containerEl = chatContainerRef.current;
    if (!contentEl || !containerEl) return;

    let rafId = null;

    const observer = new ResizeObserver(() => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        containerEl.scrollTop = containerEl.scrollHeight;
      });
    });

    observer.observe(contentEl);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const askAI = async (customQuestion = null) => {
    if (loading) return;

    const userQuestion = (
      typeof customQuestion === "string" ? customQuestion : question
    ).trim();

    if (!userQuestion) return;

    const newMessages = [
      ...messages,
      {
        role: "user",
        content: userQuestion,
      },
    ];

    setMessages(newMessages);
    if (typeof customQuestion !== "string") {
      setQuestion("");
    }

    try {
      setLoading(true);

      const response = await api.post("/chat", {
        question: userQuestion,
        mode: "auto",
        history: [],
      });

      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: response.data.answer,
        },
      ]);
    } catch (error) {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: "Failed to connect backend.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    { label: "About Me", prompt: "Tell me about yourself" },
    { label: "Education", prompt: "Tell me about your education" },
    { label: "Contact", prompt: "How can I contact you?" },
    { label: "Skills", prompt: "What are your skills?" },
    { label: "Projects", prompt: "What projects have you built?" },
    { label: "Hire Me", prompt: "Why should we hire you?" },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
        overflow: "hidden",
        background: "#ffffff",
        color: "#0f172a",
      }}
    >
      <h2
        style={{
          marginTop: 0,
          marginBottom: "8px",
          flexShrink: 0,
          color: "#0f172a",
          fontWeight: "700",
          fontSize: "20px",
        }}
      >
        AI Resume Assistant
      </h2>

      {/* Quick Buttons */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          marginBottom: "10px",
          flexShrink: 0,
        }}
      >
        {quickPrompts.map((item) => (
          <button
            key={item.label}
            type="button"
            disabled={loading}
            onClick={() => askAI(item.prompt)}
            style={{
              padding: "5px 11px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              background: "#f1f5f9",
              color: "#0f172a",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Chat Area */}
      <div
        ref={chatContainerRef}
        style={{
          flex: 1,
          minHeight: "90px",
          overflowY: "auto",
          border: "1px solid #cbd5e1",
          padding: "12px",
          borderRadius: "10px",
          marginBottom: "8px",
          background: "#f8fafc",
          color: "#0f172a",
        }}
      >
        <div ref={chatContentRef}>
          {messages.map((msg, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                marginBottom: "12px",
              }}
            >
              <div
                style={{
                  maxWidth: "75%",
                  padding: "12px 16px",
                  borderRadius: "16px",
                  background: msg.role === "user" ? "#2563eb" : "#e2e8f0",
                  color: msg.role === "user" ? "#ffffff" : "#0f172a",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {msg.role === "assistant" ? (
                  <TypingText text={msg.content} />
                ) : (
                  msg.content
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px",
              }}
            >
              <span>🤖</span>
              <span>AI is thinking...</span>
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <input
        type="text"
        value={question}
        disabled={loading}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            askAI();
          }
        }}
        placeholder="Ask something..."
        style={{
          padding: "10px 12px",
          borderRadius: "8px",
          border: "1px solid #cbd5e1",
          background: "#ffffff",
          color: "#0f172a",
          flexShrink: 0,
        }}
      />

      <button
        type="button"
        disabled={loading}
        onClick={() => askAI()}
        style={{
          marginTop: "8px",
          padding: "9px 12px",
          borderRadius: "8px",
          border: "none",
          background: "#2563eb",
          color: "#ffffff",
          fontWeight: "600",
          cursor: loading ? "not-allowed" : "pointer",
          flexShrink: 0,
        }}
      >
        {loading ? "Sending..." : "Send"}
      </button>
    </div>
  );
}