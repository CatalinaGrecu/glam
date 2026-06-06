"use client";

import React, { useEffect, useState, useCallback } from "react";
import { getCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import { ComandaDetaliata } from "../types/Comanda";
import Link from "next/link";
import OrderCard from "./components/OrderCard";
import OrderFilters from "./components/OrderFilters";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<ComandaDetaliata[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<ComandaDetaliata[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [isClient, setIsClient] = useState(false);

  // Filter and sort states
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 3; // Show 3 orders per page

  useEffect(() => {
    // Check authentication
    const userId = getCookie("userId");
    if (!userId) {
      router.push("/Autentificare");
      return;
    }

    setIsClient(true);
    fetchOrders(Number(userId));
  }, [router]);

  const applyFiltersAndSort = useCallback(() => {
    let filtered = [...orders];

    // Apply status filter
    if (selectedStatus !== "all") {
      filtered = filtered.filter((order) => order.Stare === selectedStatus);
    }

    // Apply search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (order) =>
          order.IdComanda.toString().includes(searchQuery) ||
          order.Produse.some((product) =>
            product.Denumire.toLowerCase().includes(searchQuery.toLowerCase()),
          ),
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const dateA = new Date(a.DataComenzii).getTime();
      const dateB = new Date(b.DataComenzii).getTime();
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

    setFilteredOrders(filtered);
    // Reset to page 1 when filters change
    setCurrentPage(1);
  }, [orders, selectedStatus, sortOrder, searchQuery]);

  useEffect(() => {
    // Apply filters and sorting whenever orders or filter criteria change
    applyFiltersAndSort();
  }, [applyFiltersAndSort]);

  const fetchOrders = async (userId: number) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`/api/orders?userId=${userId}`);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error loading order history");
      }

      const data = await response.json();

      if (data.success && data.data) {
        setOrders(data.data);
      } else {
        setError(data.error || "Failed to load orders");
      }
    } catch (err: any) {
      console.error("Error fetching orders:", err);
      setError(err.message || "An error occurred while loading orders.");
    } finally {
      setLoading(false);
    }
  };

  if (!isClient || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full mx-auto"></div>
          <p className="text-xl text-gray-600">Se încarcă comenzile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-10 border border-red-200">
            <div className="flex flex-col items-center text-center gap-4">
              <span className="text-6xl">⚠️</span>
              <div>
                <h3 className="text-3xl font-bold text-red-800 mb-3">
                  Eroare la încărcarea comenzilor
                </h3>
                <p className="text-red-700 text-lg mb-6">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  Reîncearcă
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
            <div className="flex-1"></div>
            <div className="text-center space-y-4">
              <h1 className="text-4xl lg:text-5xl font-serif font-black text-gray-800 leading-tight">
                <span>📦</span> Comenzile Mele
                <span className="block bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent mt-2">
                  GLAM
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                {orders.length === 0
                  ? "Nu ai plasat încă nicio comandă"
                  : `${orders.length} ${orders.length === 1 ? "comandă" : "comenzi"}`}
              </p>
            </div>
            <div className="flex-1 flex justify-center md:justify-end">
              <Link
                href="/Cont"
                className="inline-flex items-center px-6 py-3 bg-white/80 backdrop-blur-md border border-purple-200 text-purple-600 font-semibold rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 space-x-2"
              >
                <FontAwesomeIcon icon={faArrowLeft} />
                <span>Înapoi la cont</span>
              </Link>
            </div>
          </div>
        </div>

        {orders.length > 0 && (
          <>
            {/* Filters and Search */}
            <div
              className="mb-8 animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              <OrderFilters
                selectedStatus={selectedStatus}
                setSelectedStatus={setSelectedStatus}
                sortOrder={sortOrder}
                setSortOrder={setSortOrder}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                totalOrders={orders.length}
                filteredCount={filteredOrders.length}
              />
            </div>

            {/* Orders List */}
            {filteredOrders.length === 0 ? (
              <div
                className="bg-white rounded-3xl shadow-xl p-8 text-center border border-gray-200 animate-fade-in-up"
                style={{ animationDelay: "0.2s" }}
              >
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  Nicio comandă găsită
                </h3>
                <p className="text-gray-600 text-lg mb-6">
                  Nu există comenzi care să corespundă filtrelor selectate
                </p>
                <button
                  onClick={() => {
                    setSelectedStatus("all");
                    setSearchQuery("");
                  }}
                  className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold py-3 px-8 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  Resetează filtrele
                </button>
              </div>
            ) : (
              <>
                {/* Pagination Info */}
                <div className="mb-4 text-center">
                  <p className="text-gray-600 text-sm">
                    Afișare{" "}
                    <span className="font-semibold">
                      {(currentPage - 1) * ordersPerPage + 1}
                    </span>{" "}
                    -{" "}
                    <span className="font-semibold">
                      {Math.min(
                        currentPage * ordersPerPage,
                        filteredOrders.length,
                      )}
                    </span>{" "}
                    din{" "}
                    <span className="font-semibold">
                      {filteredOrders.length}
                    </span>{" "}
                    {filteredOrders.length === 1 ? "comandă" : "comenzi"}
                  </p>
                </div>

                {/* Orders List - Paginated */}
                <div className="space-y-6">
                  {filteredOrders
                    .slice(
                      (currentPage - 1) * ordersPerPage,
                      currentPage * ordersPerPage,
                    )
                    .map((order, index) => (
                      <div
                        key={order.IdComanda}
                        className="animate-fade-in-up"
                        style={{ animationDelay: `${0.05 * (index + 2)}s` }}
                      >
                        <OrderCard order={order} />
                      </div>
                    ))}
                </div>

                {/* Pagination Controls */}
                {filteredOrders.length > ordersPerPage && (
                  <div className="mt-8 flex justify-center items-center gap-3">
                    {/* Previous Button */}
                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(1, prev - 1))
                      }
                      disabled={currentPage === 1}
                      className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
                        currentPage === 1
                          ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                          : "bg-white text-purple-600 border border-purple-200 hover:bg-purple-600 hover:text-white shadow-md hover:shadow-lg transform hover:scale-105"
                      }`}
                    >
                      ← Înapoi
                    </button>

                    {/* Page Numbers */}
                    <div className="flex gap-2">
                      {Array.from(
                        {
                          length: Math.ceil(
                            filteredOrders.length / ordersPerPage,
                          ),
                        },
                        (_, i) => i + 1,
                      ).map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-10 h-10 rounded-full font-bold transition-all duration-300 ${
                            currentPage === pageNum
                              ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg scale-110"
                              : "bg-white text-gray-700 border border-gray-200 hover:border-purple-300 hover:text-purple-600 shadow-md hover:shadow-lg transform hover:scale-105"
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}
                    </div>

                    {/* Next Button */}
                    <button
                      onClick={() =>
                        setCurrentPage((prev) =>
                          Math.min(
                            Math.ceil(filteredOrders.length / ordersPerPage),
                            prev + 1,
                          ),
                        )
                      }
                      disabled={
                        currentPage ===
                        Math.ceil(filteredOrders.length / ordersPerPage)
                      }
                      className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
                        currentPage ===
                        Math.ceil(filteredOrders.length / ordersPerPage)
                          ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                          : "bg-white text-purple-600 border border-purple-200 hover:bg-purple-600 hover:text-white shadow-md hover:shadow-lg transform hover:scale-105"
                      }`}
                    >
                      Înainte →
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* Empty State */}
        {orders.length === 0 && (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center border border-gray-200 animate-fade-in-up">
            <div className="text-7xl mb-6">🛍️</div>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Nu ai comenzi încă
            </h3>
            <p className="text-gray-600 text-lg mb-8">
              Descoperă produsele noastre și plasează prima ta comandă!
            </p>
            <Link
              href="/Produse"
              className="inline-block bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold py-4 px-10 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Explorează produsele
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
