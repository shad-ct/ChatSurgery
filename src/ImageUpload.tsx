// src/ImageUpload.tsx

import React, { useRef } from "react";

interface ImageUploadProps {
  onImageUpload: (file: File) => void;
  loading: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  onImageUpload,
  loading,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="upload-box">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
        accept="image/png, image/jpeg, image/webp"
      />
      <button
        onClick={handleClick}
        disabled={loading}
        className="upload-button"
      >
        {loading ? "Processing..." : "📤 Upload Chat Screenshot"}
      </button>
    </div>
  );
};

export default ImageUpload;
