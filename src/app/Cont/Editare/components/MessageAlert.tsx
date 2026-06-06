"use client";
import React, { useEffect } from "react";

interface MessageAlertProps {
  type: "success" | "error";
  message: string;
  onClose: () => void;
}

export default function MessageAlert({
  type,
  message,
  onClose,
}: MessageAlertProps) {
  useEffect(() => {
    // Auto-close after 5 seconds
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const isSuccess = type === "success";

  return (
    <div
      className={`mb-6 p-4 rounded-xl border-2 shadow-lg animate-fade-in-up ${
        isSuccess
          ? "bg-green-50 border-green-300 text-green-800"
          : "bg-red-50 border-red-300 text-red-800"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <span className="text-2xl">{isSuccess ? "✅" : "⚠️"}</span>
          <div>
            <h3 className="font-bold text-lg mb-1">
              {isSuccess ? "Succes!" : "Eroare!"}
            </h3>
            <p className="text-sm">{message}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className={`text-2xl font-bold leading-none transition-colors duration-200 ${
            isSuccess
              ? "text-green-600 hover:text-green-800"
              : "text-red-600 hover:text-red-800"
          }`}
        >
          ×
        </button>
      </div>
    </div>
  );
}
