"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../lib/AuthContext";

export default function AutentificarePage() {
  const { setIsAuthenticated } = useAuth();
  const [form, setForm] = useState({ Username: "", Parola: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        credentials: "include",
      });
      const result = await response.json();
      setLoading(false);
      if (response.ok && result.success) {
        // Set localStorage for SPA auth
        if (typeof window !== "undefined") {
          //setCookie("isAuthenticated", "true");
          localStorage.setItem("isAuthenticated", "true");
        }
        setSuccess(true);
        setIsAuthenticated(true);
        router.push("/Produse"); // TODO - to decide where to redirect after login
      } else {
        setError(result.message || "Date de autentificare incorecte.");
      }
    } catch (err) {
      setLoading(false);
      setError("A apărut o eroare. Încearcă din nou.");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 flex items-center justify-center">
      <div className="max-w-md w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 p-8 fade-in-up">
        <h1 className="text-4xl font-serif font-black text-center mb-6 bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
          Autentificare GLAM
        </h1>
        <form className="space-y-6" onSubmit={handleSubmit} autoComplete="on">
          <input
            type="text"
            name="Username"
            id="username"
            placeholder="Username"
            value={form.Username}
            onChange={handleChange}
            className="px-4 py-3 rounded-xl border border-purple-200 bg-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
            required
            autoComplete="username"
          />
          <input
            type="password"
            name="Parola"
            id="password"
            placeholder="Parola"
            value={form.Parola}
            onChange={handleChange}
            className="px-4 py-3 rounded-xl border border-purple-200 bg-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
            required
            autoComplete="current-password"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3"
          >
            {loading ? "Se autentifică..." : "Autentifică-te"}
          </button>
          {success && (
            <div className="text-green-600 text-center font-semibold mt-2">
              Autentificare realizată cu succes!
            </div>
          )}
          {error && (
            <div className="text-red-600 text-center font-semibold mt-2">
              {error}
            </div>
          )}
        </form>
        <div className="text-center mt-6">
          <Link
            href="/Inregistrare"
            className="text-purple-600 hover:underline"
          >
            Nu ai cont? Înregistrează-te
          </Link>
        </div>
      </div>
    </div>
  );
}
