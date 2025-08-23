import React from "react";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";

const ChatWindow = ({ messages, isTyping, chatEndRef }) => (
  <div className="flex-1 p-4 overflow-y-auto max-h-[425px] space-y-3">
    {messages.map((msg, idx) => (
      <ChatMessage key={idx} message={msg} />
    ))}
    {isTyping && <TypingIndicator />}
    <div ref={chatEndRef}></div>
  </div>
);

export default ChatWindow;
