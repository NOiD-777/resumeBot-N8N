import React from "react";
import ReactMarkdown from "react-markdown";

const ChatMessage = ({ message }) => {
  const isUser = message.sender === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`px-4 py-2 rounded-2xl max-w-[80%] break-words ${
          isUser 
            ? "bg-red-700 text-white font-user"  // User font
            : "bg-gray-800 text-red-400 font-bot" // Bot font
        }`}
      >
        <ReactMarkdown>{message.text}</ReactMarkdown>
        <div className="text-xs text-gray-400 mt-1 text-right">{message.timestamp}</div>
      </div>
    </div>
  );
};

export default ChatMessage;
