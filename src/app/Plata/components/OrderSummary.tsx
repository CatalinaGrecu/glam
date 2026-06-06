"use client";

import React from "react";
import { Produs } from "../../types/Produs";

interface OrderSummaryProps {
  items: Array<Produs & { CartQuantity: number }>;
  subtotal: number;
  shippingCost: number;
  total: number;
}

export default function OrderSummary({
  items,
  subtotal,
  shippingCost,
  total,
}: OrderSummaryProps) {
  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 p-6 text-white">
        <h3 className="text-2xl font-bold flex items-center gap-2">
          📋 Rezumat comandă
        </h3>
      </div>

      {/* Items List */}
      <div className="p-6 border-b border-gray-200 max-h-64 overflow-y-auto">
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.IdProdus}
              className="flex justify-between items-start p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl hover:from-purple-100 hover:to-pink-100 transition-colors"
            >
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800 text-sm mb-1">
                  {item.Denumire}
                </h4>
                <p className="text-xs text-gray-600">
                  {item.CartQuantity}x @ {item.Pret.toFixed(2)} Lei
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-purple-600">
                  {(item.Pret * item.CartQuantity).toFixed(2)} Lei
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Details */}
      <div className="p-6 space-y-4">
        {/* Subtotal */}
        <div className="flex justify-between items-center pb-4 border-b border-gray-200">
          <span className="text-gray-700 font-medium">Subtotal</span>
          <span className="font-semibold text-gray-800">
            {subtotal.toFixed(2)} Lei
          </span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between items-center pb-4 border-b border-gray-200">
          <div>
            <span className="text-gray-700 font-medium">Livrare</span>
            {shippingCost === 0 && (
              <p className="text-xs text-green-600 font-semibold">
                ✅ Livrare gratuită
              </p>
            )}
          </div>
          <span
            className={`font-semibold ${shippingCost === 0 ? "text-green-600" : "text-gray-800"}`}
          >
            {shippingCost > 0 ? `+${shippingCost.toFixed(2)}` : "Gratuit"} Lei
          </span>
        </div>

        {/* Total */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-4 mt-6">
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-gray-800">Total</span>
            <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
              {total.toFixed(2)} Lei
            </span>
          </div>
        </div>

        {/* Security Badge */}
        <div className="mt-6 p-4 bg-green-50 border-2 border-green-200 rounded-xl flex items-center gap-3">
          <span className="text-2xl">🔒</span>
          <div className="text-sm">
            <p className="font-semibold text-green-800">Plată sigură</p>
            <p className="text-green-700">Datele tale sunt protejate</p>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          <div className="px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg text-xs font-semibold text-blue-700 flex items-center gap-1">
            <span>🔐</span> SSL Secure
          </div>
          <div className="px-3 py-2 bg-purple-50 border border-purple-200 rounded-lg text-xs font-semibold text-purple-700 flex items-center gap-1">
            <span>✓</span> Verificat
          </div>
        </div>
      </div>
    </div>
  );
}
