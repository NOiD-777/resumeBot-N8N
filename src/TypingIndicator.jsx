import React from "react";

const TypingIndicator = () => (
  <div className="flex justify-start">
    <div className="px-4 py-2 rounded-2xl bg-gray-800 text-red-400 font-heading">
      <span className="dot animate-bounce mx-1">•</span>
      <span className="dot animate-bounce mx-1">•</span>
      <span className="dot animate-bounce mx-1">•</span>
    </div>
  </div>
);

export default TypingIndicator;
