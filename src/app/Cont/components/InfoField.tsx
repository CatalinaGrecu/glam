"use client";
import React from "react";

interface InfoFieldProps {
  label: string;
  value: string;
  icon?: string;
  fullWidth?: boolean;
}

export default function InfoField({
  label,
  value,
  icon,
  fullWidth = false,
}: InfoFieldProps) {
  return (
    <div
      className={`bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200 shadow-sm hover:shadow-md transition-shadow duration-300 ${
        fullWidth ? "col-span-full" : ""
      }`}
    >
      <label className="block text-sm font-semibold text-gray-600 mb-2">
        {icon && <span className="mr-2">{icon}</span>}
        {label}
      </label>
      <p className="text-lg font-medium text-gray-800 break-words">
        {value || "—"}
      </p>
    </div>
  );
}
