import React from "react";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-serif font-black mb-3 bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
            Contact
          </h1>
          <p className="text-gray-600 text-lg">
            Informații despre companie și modalități de contact
          </p>
        </div>

        <div className="space-y-6">
          {/* Company Details */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-5 pb-2 border-b-2 border-purple-200 flex items-center gap-2">
              <span>🏢</span> Date Companie
            </h2>
            <dl className="space-y-3 text-gray-700">
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="font-semibold w-44 shrink-0">Denumire</dt>
                <dd>GC SRL</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="font-semibold w-44 shrink-0">CUI</dt>
                <dd>RO 12345678</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="font-semibold w-44 shrink-0">Reg. Comerțului</dt>
                <dd>J40/1234/2026</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="font-semibold w-44 shrink-0">Sediu social</dt>
                <dd>Str. Exemplu nr. 1, Sector 1, București, România</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="font-semibold w-44 shrink-0">Capital social</dt>
                <dd>200 RON</dd>
              </div>
            </dl>
          </div>

          {/* Contact Details */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-5 pb-2 border-b-2 border-pink-200 flex items-center gap-2">
              <span>📞</span> Date de Contact
            </h2>
            <dl className="space-y-3 text-gray-700">
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="font-semibold w-44 shrink-0">Email</dt>
                <dd>
                  <a
                    href="mailto:contact@gcsrl.ro"
                    className="text-purple-600 hover:underline"
                  >
                    contact@gcsrl.ro
                  </a>
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="font-semibold w-44 shrink-0">Telefon</dt>
                <dd>
                  <a
                    href="tel:+40712345678"
                    className="text-purple-600 hover:underline"
                  >
                    +40 712 345 678
                  </a>
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="font-semibold w-44 shrink-0">Program</dt>
                <dd>Luni – Vineri: 09:00 – 18:00</dd>
              </div>
            </dl>
          </div>

          {/* Social Media */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-5 pb-2 border-b-2 border-rose-200 flex items-center gap-2">
              <span>🌐</span> Social Media
            </h2>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-medium hover:bg-blue-100 transition-colors duration-300"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-pink-50 border border-pink-200 text-pink-700 font-medium hover:bg-pink-100 transition-colors duration-300"
              >
                Instagram
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-red-50 border border-red-200 text-red-700 font-medium hover:bg-red-100 transition-colors duration-300"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            ← Înapoi la pagina principală
          </Link>
        </div>
      </div>
    </div>
  );
}
