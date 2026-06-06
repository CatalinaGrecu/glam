"use client";

import React, { useState } from "react";

interface PaymentFormProps {
  selectedPaymentMethod: string;
  setSelectedPaymentMethod: (method: string) => void;
}

export default function PaymentForm({
  selectedPaymentMethod,
  setSelectedPaymentMethod,
}: PaymentFormProps) {
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [showCvv, setShowCvv] = useState(false);

  // Format card number with spaces
  const handleCardNumberChange = (e: string) => {
    const value = e.replace(/\D/g, "").slice(0, 16);
    const formatted = value.replace(/(\d{4})/g, "$1 ").trim();
    setCardNumber(formatted);
  };

  // Format expiry date
  const handleExpiryChange = (e: string) => {
    const value = e.replace(/\D/g, "").slice(0, 4);
    if (value.length >= 2) {
      setExpiryDate(value.slice(0, 2) + "/" + value.slice(2, 4));
    } else {
      setExpiryDate(value);
    }
  };

  // Format CVV
  const handleCvvChange = (e: string) => {
    setCvv(e.replace(/\D/g, "").slice(0, 3));
  };

  const paymentMethods = [
    {
      id: "card",
      name: "Carte de credit/debit",
      icon: "💳",
      description: "Visa, Mastercard, American Express",
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "paypal",
      name: "PayPal",
      icon: "🅿️",
      description: "Plată sigură prin PayPal",
      color: "from-blue-700 to-blue-800",
    },
    {
      id: "google",
      name: "Google Pay",
      icon: "🔵",
      description: "Plată cu Google Pay",
      color: "from-red-500 to-yellow-500",
    },
    {
      id: "transfer",
      name: "Transfer bancar",
      icon: "🏦",
      description: "Transfer direct la cont bancar",
      color: "from-green-500 to-green-600",
    },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-6 text-white">
        <h3 className="text-2xl font-bold flex items-center gap-2">
          💳 Metoda de plată
        </h3>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Payment Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {paymentMethods.map((method) => (
            <label
              key={method.id}
              className={`relative cursor-pointer transform transition-all duration-300 ${
                selectedPaymentMethod === method.id ? "scale-105" : ""
              }`}
            >
              <input
                type="radio"
                name="payment-method"
                value={method.id}
                checked={selectedPaymentMethod === method.id}
                onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                className="sr-only"
              />

              <div
                className={`p-4 rounded-2xl border-3 transition-all duration-300 ${
                  selectedPaymentMethod === method.id
                    ? `border-${method.id === "card" ? "blue" : method.id === "paypal" ? "blue" : method.id === "apple" ? "gray" : method.id === "google" ? "red" : "green"}-500 bg-gradient-to-br from-${method.color.split(" ")[1].split("-")[1]}-50`
                    : "border-gray-300 bg-gray-50 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{method.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">{method.name}</h4>
                    <p className="text-xs text-gray-600">
                      {method.description}
                    </p>
                  </div>
                </div>

                {selectedPaymentMethod === method.id && (
                  <div className="mt-3 p-2 bg-green-100 rounded-lg flex items-center gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-green-700 text-sm font-semibold">
                      Selectată
                    </span>
                  </div>
                )}
              </div>
            </label>
          ))}
        </div>

        {/* Card Payment Form */}
        {selectedPaymentMethod === "card" && (
          <div className="space-y-6 pt-6 border-t-2 border-gray-200 animate-fade-in-up">
            <h4 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              🔐 Detalii card
            </h4>

            {/* Card Preview */}
            <div className="relative h-56 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 text-white shadow-2xl overflow-hidden">
              {/* Card design elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12"></div>

              <div className="relative z-10 h-full flex flex-col justify-between">
                {/* Top */}
                <div>
                  <p className="text-xs text-gray-400 mb-2">CARD NUMBER</p>
                  <p className="text-2xl font-mono tracking-widest">
                    {cardNumber || "•••• •••• •••• ••••"}
                  </p>
                </div>

                {/* Bottom */}
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">CARD HOLDER</p>
                    <p className="font-semibold text-lg">
                      {cardHolder.toUpperCase() || "YOUR NAME"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 mb-1">VALID THRU</p>
                    <p className="font-semibold text-lg">
                      {expiryDate || "MM/YY"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              {/* Card Holder Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Titularul cardului *
                </label>
                <input
                  type="text"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  placeholder="Introdu numele exact de pe card"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-lg"
                />
              </div>

              {/* Card Number */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Numărul cardului *
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => handleCardNumberChange(e.target.value)}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-lg font-mono tracking-widest"
                />
              </div>

              {/* Expiry and CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Data expirării *
                  </label>
                  <input
                    type="text"
                    value={expiryDate}
                    onChange={(e) => handleExpiryChange(e.target.value)}
                    placeholder="MM/YY"
                    maxLength={5}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-lg font-mono"
                  />
                </div>

                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    CVV *
                  </label>
                  <div className="relative">
                    <input
                      type={showCvv ? "text" : "password"}
                      value={cvv}
                      onChange={(e) => handleCvvChange(e.target.value)}
                      placeholder="•••"
                      maxLength={3}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-lg font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCvv(!showCvv)}
                      className="absolute right-3 top-1/2 transform translate-y-2 text-gray-600 hover:text-gray-800"
                    >
                      {showCvv ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Payment Methods Info */}
        {selectedPaymentMethod !== "card" && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl p-6 text-center animate-fade-in-up">
            <p className="text-lg font-semibold text-gray-800 mb-2">
              {paymentMethods.find((m) => m.id === selectedPaymentMethod)?.name}
            </p>
            <p className="text-gray-600">
              Vei fi redirecționat la
              <span className="font-bold text-purple-600">
                {" "}
                {
                  paymentMethods.find((m) => m.id === selectedPaymentMethod)
                    ?.name
                }{" "}
              </span>
              pentru a completa plata în siguranță.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
