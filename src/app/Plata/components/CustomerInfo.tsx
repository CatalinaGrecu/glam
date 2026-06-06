"use client";

import React from "react";
import { Utilizator } from "../../types/Utilizator";

interface CustomerInfoProps {
  userData: Utilizator | null;
  shippingAddress: string;
  setShippingAddress: (address: string) => void;
}

export default function CustomerInfo({
  userData,
  shippingAddress,
  setShippingAddress,
}: CustomerInfoProps) {
  return (
    <div className="space-y-6">
      {/* Customer Details Card */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            👤 Informații client
          </h3>
        </div>

        {/* Content */}
        <div className="p-6">
          {userData && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-200">
              <div>
                <p className="text-sm text-gray-600 font-medium mb-1">Nume</p>
                <p className="text-lg font-semibold text-gray-800">
                  {userData.Prenume} {userData.Nume}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium mb-1">Email</p>
                <p className="text-lg font-semibold text-gray-800 break-all">
                  {userData.email}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium mb-1">
                  Telefon
                </p>
                <p className="text-lg font-semibold text-gray-800">
                  {userData.Telefon}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium mb-1">
                  Utilizator
                </p>
                <p className="text-lg font-semibold text-gray-800">
                  {userData.Username}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Shipping Address Card */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-500 p-6 text-white">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            🚚 Adresa de livrare
          </h3>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Adresa de livrare *
              </label>
              <textarea
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="Introdu adresa completă (Strada, Numărul, Bloc, Apartament, Oraș, Cod Poștal)"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all resize-none"
                rows={4}
              />
              <p className="text-xs text-gray-500 mt-2">
                Asigură-te că adresa este corectă pentru a evita problemele cu
                livrarea
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
