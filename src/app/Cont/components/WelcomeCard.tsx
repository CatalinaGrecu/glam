"use client";
import React from "react";

interface WelcomeCardProps {
  firstName: string;
  lastName: string;
}

export default function WelcomeCard({ firstName }: WelcomeCardProps) {
  return (
    <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 rounded-3xl shadow-2xl p-8 text-white mb-8 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Bună, {firstName} ! 👋</h2>
          <p className="text-white/90 text-lg">Bine ai revenit în contul tău</p>
        </div>
        <div className="hidden md:block">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <span className="text-5xl">🤩</span>
          </div>
        </div>
      </div>
    </div>
  );
}
