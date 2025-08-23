import React, { useRef } from "react";

const FileUploader = ({ onUpload }) => {
  const inputRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    onUpload(file);
    e.target.value = null;
  };

  return (
    <label
      className="block p-3 border-t border-red-700 bg-gray-900 text-white cursor-pointer font-bot text-center rounded-b-2xl hover:bg-red-800 font-Urbanist"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        onUpload(e.dataTransfer.files[0]);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        onChange={handleFile}
        className="hidden"
      />
      Upload Resume (PDF) or Drag & Drop
    </label>
  );
};

export default FileUploader;
