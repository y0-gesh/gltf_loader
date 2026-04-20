"use client";

import React, { useState, useCallback } from "react";
import { useModel } from "@/context/ModelContext";

const Uploader = () => {
  const [isDragging, setIsDragging] = useState(false);
  const { setModel } = useModel();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      if (file.name.toLowerCase().endsWith(".glb")) {
        setModel(file);
      } else {
        alert("Please upload a .glb file");
      }
    }
  }, [setModel]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      setModel(files[0]);
    }
  };

  return (
    <div
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
      className={`drag-zone glass-panel w-full max-w-xl h-64 flex flex-col items-center justify-center relative cursor-pointer ${
        isDragging ? "active" : ""
      }`}
    >
      <input
        type="file"
        accept=".glb"
        onChange={handleInputChange}
        className="absolute inset-0 opacity-0 cursor-pointer"
      />
      <div className="flex flex-col items-center gap-4 text-center px-6">
        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center animate-pulse">
            <svg viewBox="0 0 24 24" className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5 v14 M5 12 h14" />
            </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-1">Click or Drop Model</h3>
          <p className="text-sm text-zinc-400">Supports .glb files (up to 200MB)</p>
        </div>
      </div>
    </div>
  );
};

export default Uploader;
