import React, { useState, useEffect, useRef, useCallback } from "react";
import ChatWindow from "./ChatWindow";
import ChatInput from "./ChatInput";
import FileUploader from "./FileUploader";

// Generate unique session ID
const generateSessionId = () => "sess-" + Math.random().toString(36).substr(2, 9);

function App() {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("chatMessages");
    return saved ? JSON.parse(saved) : [];
  });
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId] = useState(generateSessionId());
  const chatEndRef = useRef(null);

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Save messages
  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  // Initial greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          sender: "bot",
          text: "Hey! I’m your AI resume bot. Upload your resume or ask me anything about it.",
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    }
  }, []);

  const addMessage = (msg) => setMessages((prev) => [...prev, msg]);

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim()) return;

      const newMessages = [
        ...messages,
        { sender: "user", text, timestamp: new Date().toLocaleTimeString() },
      ];
      setMessages(newMessages);
      setIsTyping(true);

      try {
        const response = await fetch("http://localhost:5678/webhook/get-chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, sessionId }),
        });

        const data = await response.json();
        const botReply = Array.isArray(data)
          ? data.map((item) => item.text || item.reply).join("\n")
          : data.reply || "No reply from bot.";

        setIsTyping(false);
        addMessage({
          sender: "bot",
          text: botReply,
          timestamp: new Date().toLocaleTimeString(),
        });
      } catch {
        setIsTyping(false);
        addMessage({
          sender: "bot",
          text: "Error connecting to bot.",
          timestamp: new Date().toLocaleTimeString(),
        });
      }
    },
    [messages, sessionId]
  );

  const handleFileUpload = async (file) => {
    if (!file) return;

    addMessage({ sender: "user", text: `Uploaded file: ${file.name}`, timestamp: new Date().toLocaleTimeString() });
    setIsTyping(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("sessionId", sessionId);

    try {
      const response = await fetch("http://localhost:5678/webhook/upload-pdf", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      const botReply = Array.isArray(data)
        ? data.map((item) => item.text || item.reply).join("\n")
        : data.reply || "No reply from bot.";

      setIsTyping(false);
      addMessage({
        sender: "bot",
        text: botReply,
        timestamp: new Date().toLocaleTimeString(),
      });
    } catch {
      setIsTyping(false);
      addMessage({
        sender: "bot",
        text: "Error uploading file.",
        timestamp: new Date().toLocaleTimeString(),
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black p-4 font-sans">
      <h1 className="flex items-center text-white mb-6 text-6xl font-bot">
  <img
    src="https://www.shutterstock.com/image-vector/robot-white-speech-bubble-on-600nw-715937065.jpg"
    alt="ResumeRadar Logo"
    className="w-15 h-14 mr-4 rounded-[25%] object-cover"
  />
  ResumeRadar
</h1>

      <div className="flex flex-col w-full max-w-5xl bg-gray-900 shadow-xl rounded-2xl overflow-hidden">
        <ChatWindow messages={messages} isTyping={isTyping} chatEndRef={chatEndRef} />
        <ChatInput onSend={sendMessage} />
        <FileUploader onUpload={handleFileUpload} />
      </div>
    </div>
  );
}

export default App;
