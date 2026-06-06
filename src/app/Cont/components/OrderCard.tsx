"use client";
import React, { useState } from "react";
import { ComandaDetaliata, StareComanda } from "../../types/Comanda";

interface OrderCardProps {
  order: ComandaDetaliata;
}

export default function OrderCard({ order }: OrderCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Map status to colors and icons
  const getStatusInfo = (status: StareComanda) => {
    const statusMap: Record<
      StareComanda,
      { color: string; icon: string; label: string }
    > = {
      Processing: {
        color: "bg-blue-100 text-blue-800 border-blue-300",
        icon: "⏳",
        label: "Processing",
      },
      Shipped: {
        color: "bg-yellow-100 text-yellow-800 border-yellow-300",
        icon: "📦",
        label: "Shipped",
      },
      Delivered: {
        color: "bg-green-100 text-green-800 border-green-300",
        icon: "✅",
        label: "Delivered",
      },
      Cancelled: {
        color: "bg-red-100 text-red-800 border-red-300",
        icon: "❌",
        label: "Cancelled",
      },
      Plasata: {
        color: "bg-blue-100 text-blue-800 border-blue-300",
        icon: "⏳",
        label: "Plasată",
      },
      "În livrare": {
        color: "bg-yellow-100 text-yellow-800 border-yellow-300",
        icon: "📦",
        label: "În livrare",
      },
      Livrată: {
        color: "bg-green-100 text-green-800 border-green-300",
        icon: "✅",
        label: "Livrată",
      },
    };
    return (
      statusMap[status] || {
        color: "bg-gray-100 text-gray-800 border-gray-300",
        icon: "📋",
        label: status,
      }
    );
  };

  const statusInfo = getStatusInfo(order.Stare);
  const formattedDate = new Date(order.DataComenzii).toLocaleDateString(
    "ro-RO",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );

  const totalProducts = order.Produse.reduce((sum, p) => sum + p.Cantitate, 0);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Header */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="cursor-pointer p-6 bg-gradient-to-r from-purple-50 via-pink-50 to-rose-50 hover:from-purple-100 hover:via-pink-100 hover:to-rose-100 transition-colors duration-300"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Left side: Order ID and Date */}
          <div className="flex-1">
            <p className="text-sm text-gray-600 font-medium mb-1">Order ID</p>
            <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
              #{order.IdComanda}
            </h3>
            <p className="text-sm text-gray-500 mt-2">📅 {formattedDate}</p>
          </div>

          {/* Middle: Status */}
          <div className="flex items-center justify-center md:justify-start">
            <div
              className={`px-4 py-2 rounded-full font-semibold border-2 flex items-center gap-2 transition-transform duration-300 hover:scale-105 ${statusInfo.color}`}
            >
              <span className="text-xl">{statusInfo.icon}</span>
              <span>{statusInfo.label}</span>
            </div>
          </div>

          {/* Right side: Total and Expand */}
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-600 font-medium mb-1">Total</p>
              <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
                {order.Pret.toFixed(2)} Lei
              </p>
            </div>
            <button
              className="text-2xl transition-transform duration-300 transform hover:scale-125 active:scale-95"
              aria-label={isExpanded ? "Collapse" : "Expand"}
            >
              {isExpanded ? "▲" : "▼"}
            </button>
          </div>
        </div>

        {/* Product Summary Line */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-sm text-gray-600">
            <span className="font-semibold text-gray-800">
              {order.Produse.length}
            </span>{" "}
            product{order.Produse.length !== 1 ? "s" : ""} •{" "}
            <span className="font-semibold text-gray-800">{totalProducts}</span>{" "}
            item{totalProducts !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-gray-200 p-6 bg-white animate-fade-in-up">
          <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">📦</span> Products in Order
          </h4>

          <div className="space-y-3">
            {order.Produse.map((product, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row md:items-center md:justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl hover:from-purple-100 hover:to-pink-100 transition-colors duration-300 border border-purple-100"
              >
                <div className="flex-1 mb-3 md:mb-0">
                  <h5 className="font-semibold text-gray-800 text-base mb-1">
                    {product.Denumire}
                  </h5>
                  <p className="text-sm text-gray-600">
                    Price per unit:{" "}
                    <span className="font-semibold">
                      {product.Pret.toFixed(2)} Lei
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">Quantity</p>
                    <p className="text-xl font-bold text-purple-600 bg-white rounded-lg px-3 py-1 border border-purple-200">
                      {product.Cantitate}x
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Subtotal</p>
                    <p className="text-xl font-bold text-pink-600">
                      {(product.Pret * product.Cantitate).toFixed(2)} Lei
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Summary */}
          <div className="mt-6 pt-6 border-t border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <p className="text-sm text-gray-600 mb-2">
                Order Status Timeline
              </p>
              <div className="flex items-center gap-2">
                <div
                  className={`w-3 h-3 rounded-full ${statusInfo.color.split(" ")[0].replace("bg-", "bg-")}`}
                ></div>
                <span className="font-semibold text-gray-700">
                  {statusInfo.label}
                </span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl p-4 text-center md:text-right">
              <p className="text-sm font-medium mb-1">Order Total</p>
              <p className="text-3xl font-bold">{order.Pret.toFixed(2)} Lei</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
