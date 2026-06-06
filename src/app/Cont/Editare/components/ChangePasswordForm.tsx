"use client";
import React, { useState } from "react";
import { getCookie } from "cookies-next";

interface MessageAlertProps {
  type: "success" | "error";
  message: string;
  onClose: () => void;
}

function MessageAlert({ type, message, onClose }: MessageAlertProps) {
  return (
    <div
      className={`mb-6 p-4 rounded-xl border-2 ${
        type === "success"
          ? "bg-green-50 border-green-300 text-green-800"
          : "bg-red-50 border-red-300 text-red-800"
      } animate-fade-in flex items-center justify-between`}
    >
      <div className="flex items-center">
        <span className="text-2xl mr-3">
          {type === "success" ? "✅" : "⚠️"}
        </span>
        <p className="font-medium">{message}</p>
      </div>
      <button
        onClick={onClose}
        className="text-gray-500 hover:text-gray-700 transition-colors"
        aria-label="Close message"
      >
        ✕
      </button>
    </div>
  );
}

export default function ChangePasswordForm() {
  const [parolaVeche, setParolaVeche] = useState("");
  const [parolaNoua, setParolaNoua] = useState("");
  const [parolaNoua2, setParolaNoua2] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!parolaVeche || !parolaNoua || !parolaNoua2) {
      setMessage({ type: "error", text: "Toate câmpurile sunt obligatorii." });
      return;
    }

    if (parolaNoua !== parolaNoua2) {
      setMessage({ type: "error", text: "Parola nouă nu coincide cu confirmarea." });
      return;
    }

    setLoading(true);
    try {
      const userId = getCookie("userId");
      if (!userId) {
        throw new Error("Nu am putut găsi ID-ul utilizatorului.");
      }

      const response = await fetch("/api/user/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          IdUtilizator: Number(userId),
          ParolaVeche: parolaVeche,
          ParolaNoua: parolaNoua,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Eroare la schimbarea parolei.");
      }

      setMessage({ type: "success", text: "Parola a fost schimbată cu succes!" });
      setParolaVeche("");
      setParolaNoua("");
      setParolaNoua2("");
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "A apărut o eroare." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 p-8 animate-fade-in-up mt-8">
      {message && (
        <MessageAlert
          type={message.type}
          message={message.text}
          onClose={() => setMessage(null)}
        />
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-200 flex items-center">
            <span className="mr-2">🔒</span>
            Schimbare Parolă
          </h2>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="parolaVeche"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Parola Actuală <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                id="parolaVeche"
                value={parolaVeche}
                onChange={(e) => setParolaVeche(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 bg-white/50"
                placeholder="Introdu parola actuală"
              />
            </div>

            <div>
              <label
                htmlFor="parolaNoua"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Parola Nouă <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                id="parolaNoua"
                value={parolaNoua}
                onChange={(e) => setParolaNoua(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 bg-white/50"
                placeholder="Introdu parola nouă"
              />
            </div>

            <div>
              <label
                htmlFor="parolaNoua2"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Confirmă Parola Nouă <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                id="parolaNoua2"
                value={parolaNoua2}
                onChange={(e) => setParolaNoua2(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 bg-white/50"
                placeholder="Confirmă parola nouă"
              />
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Se salvează...
              </span>
            ) : (
              "🔑 Schimbă Parola"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
