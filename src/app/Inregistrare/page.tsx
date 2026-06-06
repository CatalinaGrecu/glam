"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function InregistrarePage() {
  const [form, setForm] = useState({
    Nume: "",
    Prenume: "",
    Telefon: "",
    email: "",
    Username: "",
    Parola: "",
    Adresa: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    // sanitize input
    const sanitizedValue = e.target.value.trim();    

    setForm({ ...form, [e.target.name]: sanitizedValue });
    console.log("Form updated:", { ...form, [e.target.name]: sanitizedValue });    
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      setLoading(false);
      if (response.ok && result.success) {
        setSuccess(true);
      } else {
        setError(result.error || "A apărut o eroare. Încearcă din nou.");
      }
    } catch (err) {
      setLoading(false);
      setError("A apărut o eroare. Încearcă din nou.");
    }
  };

  let messageObject: JSX.Element | null = null;
  
  if (success) {
    setLoading(true);
    messageObject = (
      <span>
        <div className="text-green-600 text-center font-semibold mt-2">
          Înregistrare realizată cu succes!
        </div>
        <div className="text-green-600 text-center font-semibold mt-2">
          Vei fi redirecționat către pagina principală...
        </div>
      </span>
    );
    setTimeout(() => {
      window.location.href = "/"; // Redirect to home after 3 seconds
    }, 1500);
    setLoading(false);
  }
  else if (error) {
    messageObject = (
      <div className="text-red-600 text-center font-semibold mt-2">
        {error}
      </div>
    );
  }
  else
  {
    messageObject = null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 flex items-center justify-center">
      <div className="max-w-lg w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 p-8 fade-in-up">
        <h1 className="text-4xl font-serif font-black text-center mb-6 bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
          Creează contul tău GLAM
        </h1>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="Nume"
              placeholder="Nume"
              value={form.Nume}
              onChange={handleChange}
              className="px-4 py-3 rounded-xl border border-purple-200 bg-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
              required
            />
            <input
              type="text"
              name="Prenume"
              placeholder="Prenume"
              value={form.Prenume}
              onChange={handleChange}
              className="px-4 py-3 rounded-xl border border-purple-200 bg-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
              required
            />
          </div>
          <input
            type="text"
            name="Telefon"
            placeholder="Telefon"
            value={form.Telefon}
            onChange={handleChange}
            className="px-4 py-3 rounded-xl border border-purple-200 bg-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="px-4 py-3 rounded-xl border border-purple-200 bg-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
            required
          />
          <input
            type="text"
            name="Username"
            placeholder="Username"
            value={form.Username}
            onChange={handleChange}
            className="px-4 py-3 rounded-xl border border-purple-200 bg-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
            required
          />
          <input
            type="password"
            name="Parola"
            placeholder="Parola"
            value={form.Parola}
            onChange={handleChange}
            className="px-4 py-3 rounded-xl border border-purple-200 bg-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
            required
          />
          <input
            type="text"
            name="Adresa"
            placeholder="Adresa"
            value={form.Adresa}
            onChange={handleChange}
            className="px-4 py-3 rounded-xl border border-purple-200 bg-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3"
          >
            {loading ? "Se înregistrează..." : "Înregistrează-te"}
          </button>
          { messageObject }
          
        </form>
        <div className="text-center mt-6">
          <Link href="/" className="text-purple-600 hover:underline">
            Înapoi la pagina principală
          </Link>
        </div>
      </div>
    </div>
  );
}
