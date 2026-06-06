"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Utilizator } from "../../types/Utilizator";
import InfoField from "./InfoField";

interface AccountInfoProps {
  userData: Utilizator;
}

export default function AccountInfo({ userData }: AccountInfoProps) {
  const router = useRouter();

  const handleEditProfile = () => {
    router.push("/Cont/Editare");
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 p-8 animate-fade-in-up">
      {/* Edit Profile Button */}
      <div className="mb-6 flex justify-end">
        <button
          onClick={handleEditProfile}
          className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
        >
          <span>✏️</span>
          <span>Editează Profilul</span>
        </button>
      </div>

      <div className="space-y-6">
        {/* Personal Information Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-200">
            📋 Informații Personale
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoField label="Prenume" value={userData.Prenume} icon="👤" />
            <InfoField label="Nume" value={userData.Nume} icon="👤" />
          </div>
        </div>

        {/* Contact Information Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-pink-200">
            📞 Informații de Contact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoField label="Telefon" value={userData.Telefon} icon="📱" />
            <InfoField label="Email" value={userData.email} icon="📧" />
          </div>
        </div>

        {/* Address Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-rose-200">
            🏠 Adresă
          </h2>
          <InfoField
            label="Adresa Completă"
            value={userData.Adresa}
            icon="📍"
            fullWidth
          />
        </div>
      </div>
    </div>
  );
}
