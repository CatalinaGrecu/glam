"use client";
import React, { useEffect, useState } from "react";
import { getCookie } from "cookies-next";
import { ComandaDetaliata } from "../../types/Comanda";
import OrderCard from "./OrderCard";

export default function OrderHistory() {
  const [orders, setOrders] = useState<ComandaDetaliata[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        // Get userId from cookie
        const userId = getCookie("userId");

        if (!userId) {
          setError("Unable to find user ID. Please log in again.");
          return;
        }

        // Fetch orders from API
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

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="w-full mt-8 animate-fade-in-up">
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-200">
          <div className="flex justify-center mb-4">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-purple-600"></div>
          </div>
          <p className="text-gray-700 text-lg font-medium">
            Loading your orders...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full mt-8 animate-fade-in-up">
        <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-2xl shadow-lg p-8 border-2 border-red-300">
          <div className="flex items-start gap-4">
            <span className="text-4xl">⚠️</span>
            <div>
              <h3 className="text-xl font-bold text-red-800 mb-2">
                Error Loading Orders
              </h3>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full mt-8 animate-fade-in-up">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-3 flex items-center gap-3">
          <span className="text-4xl">📋</span> Order History
        </h2>
        <p className="text-gray-600 text-lg">
          {orders.length === 0
            ? "You haven't placed any orders yet."
            : `You have ${orders.length} order${orders.length !== 1 ? "s" : ""}`}
        </p>
      </div>

      {/* Orders Grid */}
      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-200">
          <div className="mb-6">
            <span className="text-6xl">🛍️</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            No Orders Yet
          </h3>
          <p className="text-gray-600 mb-6">
            Start shopping to see your orders here! Browse our collection and
            find something you love.
          </p>
          <a
            href="/Produse"
            className="inline-block bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Continue Shopping 🛒
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {orders.map((order, index) => (
            <div
              key={order.IdComanda}
              className="fade-in-up-delay-1"
              style={{
                animationDelay: `${index * 0.1}s`,
                opacity: 0,
              }}
            >
              <OrderCard order={order} />
            </div>
          ))}
        </div>
      )}

      {/* Footer Stats */}
      {orders.length > 0 && (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
            <div className="text-4xl mb-3">📦</div>
            <p className="text-gray-600 font-medium mb-1">Total Orders</p>
            <p className="text-4xl font-bold text-blue-600">{orders.length}</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200">
            <div className="text-4xl mb-3">✅</div>
            <p className="text-gray-600 font-medium mb-1">Delivered</p>
            <p className="text-4xl font-bold text-green-600">
              {
                orders.filter(
                  (o) => o.Stare === "Delivered" || o.Stare === "Livrată",
                ).length
              }
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
            <div className="text-4xl mb-3">💰</div>
            <p className="text-gray-600 font-medium mb-1">Total Spent</p>
            <p className="text-4xl font-bold text-purple-600">
              {orders.reduce((sum, o) => sum + o.Pret, 0).toFixed(2)} Lei
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
