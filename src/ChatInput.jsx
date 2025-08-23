import React, { useState } from "react";

const ChatInput = ({ onSend }) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <div className="flex items-center border-t border-red-700 p-3 bg-gray-900">
      <input
  value={input}
  onChange={(e) => setInput(e.target.value)}
  onKeyPress={(e) => e.key === "Enter" && handleSend()}
  placeholder="Type your message..."
  className="flex-1 px-4 py-2 border border-red-600 rounded-full bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-red-500 font-user"
/>


      <button
        onClick={handleSend}
        className="ml-2 px-5 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition font-bot"
      >
        Send
      </button>
    </div>
  );
};

export default ChatInput;
