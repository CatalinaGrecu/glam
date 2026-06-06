"use client";

import React, { useState } from "react";
import { ComandaDetaliata } from "../../types/Comanda";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faClock,
  faTruck,
  faBan,
} from "@fortawesome/free-solid-svg-icons";
import OrderProductCarousel from "./OrderProductCarousel";

interface OrderCardProps {
  order: ComandaDetaliata;
}

export default function OrderCard({ order }: OrderCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "Processing":
        return {
          label: "În procesare",
          color: "yellow",
          bgColor: "bg-yellow-50",
          borderColor: "border-yellow-300",
          textColor: "text-yellow-800",
          icon: "⏳",
        };
      case "Shipped":
        return {
          label: "În livrare",
          color: "blue",
          bgColor: "bg-blue-50",
          borderColor: "border-blue-300",
          textColor: "text-blue-800",
          icon: "🚚",
        };
      case "Delivered":
        return {
          label: "Livrată",
          color: "green",
          bgColor: "bg-green-50",
          borderColor: "border-green-300",
          textColor: "text-green-800",
          icon: "✅",
        };
      case "Cancelled":
        return {
          label: "Anulată",
          color: "red",
          bgColor: "bg-red-50",
          borderColor: "border-red-300",
          textColor: "text-red-800",
          icon: "❌",
        };
      default:
        return {
          label: status,
          color: "gray",
          bgColor: "bg-gray-50",
          borderColor: "border-gray-300",
          textColor: "text-gray-800",
          icon: "📦",
        };
    }
  };

  const statusInfo = getStatusInfo(order.Stare);

  const formatDate = (date: Date) => {
    const d = new Date(date);
    return d.toLocaleDateString("ro-RO", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTotalItems = () => {
    return order.Produse.reduce((sum, product) => sum + product.Cantitate, 0);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow">
      {/* Card Header - Compact */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 p-4 text-white">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold">Comanda #{order.IdComanda}</h3>
              <div
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${statusInfo.bgColor} border ${statusInfo.borderColor}`}
              >
                <span>{statusInfo.icon}</span>
                <span className={`font-semibold ${statusInfo.textColor}`}>
                  {statusInfo.label}
                </span>
              </div>
            </div>
            <p className="text-purple-100 text-xs">
              📅 {formatDate(order.DataComenzii)}
            </p>
          </div>

          <div className="text-right">
            <div className="text-2xl font-black">
              {order.Pret.toFixed(2)} Lei
            </div>
            <div className="text-purple-100 text-xs">
              {getTotalItems()} {getTotalItems() === 1 ? "produs" : "produse"}
            </div>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5">
        {/* Products Carousel */}
        <div className="mb-4">
          <h4 className="font-semibold text-gray-700 mb-3 text-sm flex items-center gap-2">
            <span>📦</span>
            <span>Produse comandate ({order.Produse.length})</span>
          </h4>
          <OrderProductCarousel products={order.Produse} />
        </div>

        {/* Order Summary - Toggle */}
        {!isExpanded && (
          <button
            onClick={() => setIsExpanded(true)}
            className="w-full text-center text-sm text-purple-600 font-semibold hover:text-pink-500 transition-colors py-2 border-t border-gray-100"
          >
            ▼ Vezi detalii comandă
          </button>
        )}

        {isExpanded && (
          <div className="mt-4 space-y-4 border-t border-gray-200 pt-4 animate-fade-in-up">
            {/* Order Summary */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-300 p-4">
              <h4 className="font-bold text-gray-800 mb-3 text-sm">
                💰 Rezumat comandă
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center pb-2 border-b border-green-200">
                  <span className="text-gray-700">Total produse</span>
                  <span className="font-semibold text-gray-800">
                    {getTotalItems()}{" "}
                    {getTotalItems() === 1 ? "produs" : "produse"}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="font-bold text-gray-800">Total comandă</span>
                  <span className="text-lg font-black text-green-700">
                    {order.Pret.toFixed(2)} Lei
                  </span>
                </div>
              </div>
            </div>

            {/* Collapse Button */}
            <button
              onClick={() => setIsExpanded(false)}
              className="w-full text-center text-sm text-purple-600 font-semibold hover:text-pink-500 transition-colors py-2"
            >
              ▲ Ascunde detalii
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
