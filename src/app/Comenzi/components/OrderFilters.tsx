"use client";

import React from "react";

interface OrderFiltersProps {
  selectedStatus: string;
  setSelectedStatus: (status: string) => void;
  sortOrder: "newest" | "oldest";
  setSortOrder: (order: "newest" | "oldest") => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  totalOrders: number;
  filteredCount: number;
}

export default function OrderFilters({
  selectedStatus,
  setSelectedStatus,
  sortOrder,
  setSortOrder,
  searchQuery,
  setSearchQuery,
  totalOrders,
  filteredCount,
}: OrderFiltersProps) {
  const statusOptions = [
    { value: "all", label: "Toate comenzile", icon: "📦", color: "gray" },
    { value: "Processing", label: "În procesare", icon: "⏳", color: "yellow" },
    { value: "Shipped", label: "În livrare", icon: "🚚", color: "blue" },
    { value: "Delivered", label: "Livrată", icon: "✅", color: "green" },
    { value: "Cancelled", label: "Anulată", icon: "❌", color: "red" },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-6 text-white">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            🔍 Filtre și căutare
          </h3>
          <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-semibold">
            {filteredCount} / {totalOrders} comenzi
          </span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Search Bar */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Caută comandă
          </label>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Introdu număr comandă sau nume produs..."
              className="w-full px-5 py-3 pl-12 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
            />
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl">
              🔍
            </span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Filtrează după status
          </label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {statusOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedStatus(option.value)}
                className={`p-3 rounded-xl border-2 transition-all transform hover:scale-105 ${
                  selectedStatus === option.value
                    ? `border-${option.color}-500 bg-${option.color}-50 shadow-md`
                    : "border-gray-300 bg-gray-50 hover:bg-gray-100"
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">{option.icon}</div>
                  <div
                    className={`text-xs font-semibold ${
                      selectedStatus === option.value
                        ? `text-${option.color}-700`
                        : "text-gray-600"
                    }`}
                  >
                    {option.label}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Sort Order */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Sortează după dată
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setSortOrder("newest")}
              className={`flex-1 p-4 rounded-xl border-2 transition-all transform hover:scale-105 ${
                sortOrder === "newest"
                  ? "border-purple-500 bg-purple-50 shadow-md"
                  : "border-gray-300 bg-gray-50 hover:bg-gray-100"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">📅</span>
                <div className="text-left">
                  <div
                    className={`font-bold ${sortOrder === "newest" ? "text-purple-700" : "text-gray-700"}`}
                  >
                    Cele mai recente
                  </div>
                  <div className="text-xs text-gray-500">Newest first</div>
                </div>
              </div>
            </button>

            <button
              onClick={() => setSortOrder("oldest")}
              className={`flex-1 p-4 rounded-xl border-2 transition-all transform hover:scale-105 ${
                sortOrder === "oldest"
                  ? "border-purple-500 bg-purple-50 shadow-md"
                  : "border-gray-300 bg-gray-50 hover:bg-gray-100"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">📜</span>
                <div className="text-left">
                  <div
                    className={`font-bold ${sortOrder === "oldest" ? "text-purple-700" : "text-gray-700"}`}
                  >
                    Cele mai vechi
                  </div>
                  <div className="text-xs text-gray-500">Oldest first</div>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Reset Filters Button */}
        {(selectedStatus !== "all" ||
          searchQuery !== "" ||
          sortOrder !== "newest") && (
          <button
            onClick={() => {
              setSelectedStatus("all");
              setSearchQuery("");
              setSortOrder("newest");
            }}
            className="w-full py-3 px-6 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <span>🔄</span>
            Resetează toate filtrele
          </button>
        )}
      </div>
    </div>
  );
}
