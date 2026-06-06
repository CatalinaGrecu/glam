/* eslint-disable react/jsx-no-duplicate-props */
"use client";

import React, { useState, useEffect } from "react";
import { getCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import { Utilizator } from "../types/Utilizator";
import { getCart, clearCart } from "../lib/cart";
import { CartProdus } from "../types/CartProdus";
import { Produs } from "../types/Produs";
import OrderSummary from "./components/OrderSummary";
import CustomerInfo from "./components/CustomerInfo";
import PaymentForm from "./components/PaymentForm";
import Link from "next/link";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

interface CheckoutItem extends Produs {
  CartQuantity: number;
}

export default function CheckoutPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CheckoutItem[]>([]);
  const [userData, setUserData] = useState<Utilizator | null>(null);
  const [loading, setLoading] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>("");
  const { toasts, showToast, removeToast } = useToast();

  // Form states
  const [shippingAddress, setShippingAddress] = useState("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<string>("card");

  const loadCheckoutData = React.useCallback(
    async (userId: number) => {
      try {
        setLoading(true);
        setError("");

        // Fetch user data
        const userResponse = await fetch(`/api/user?id=${userId}`);
        if (userResponse.ok) {
          const user = await userResponse.json();
          setUserData(user);
          setShippingAddress(user.Adresa || "");
        }

        // Load cart items
        const cart = getCart();
        if (cart.length === 0) {
          router.push("/Cos");
          return;
        }

        const itemsWithDetails: CheckoutItem[] = [];
        for (const cartItem of cart) {
          try {
            const response = await fetch(
              `/api/product?id=${cartItem.IdProdus}`,
            );
            if (response.ok) {
              const product = await response.json();
              if (product && !product.error) {
                itemsWithDetails.push({
                  ...product,
                  CartQuantity: cartItem.Cantitate,
                });
              }
            }
          } catch (err) {
            console.error(`Error fetching product ${cartItem.IdProdus}:`, err);
          }
        }

        setCartItems(itemsWithDetails);
      } catch (err) {
        console.error("Error loading checkout data:", err);
        setError("Eroare la încărcarea datelor de checkout");
      } finally {
        setLoading(false);
      }
    },
    [router],
  );

  useEffect(() => {
    // Check authentication
    const userId = getCookie("userId");
    if (!userId) {
      router.push("/Autentificare");
      return;
    }

    setIsClient(true);
    loadCheckoutData(Number(userId));
  }, [router, loadCheckoutData]);

  const getTotalPrice = () => {
    return cartItems.reduce(
      (total, item) => total + item.Pret * item.CartQuantity,
      0,
    );
  };

  const getSubtotal = () => getTotalPrice();
  const getShippingCost = () => (getSubtotal() > 200 ? 0 : 25); // Free shipping over 200 Lei
  const getTotal = () =>
    parseFloat((getSubtotal() + getShippingCost()).toFixed(2));

  const handleFinalizeOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!shippingAddress.trim()) {
      setError("Te rugăm să introduci adresa de livrare");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const userId = getCookie("userId");

      if (!userId) {
        setError("Sesiunea a expirat. Te rugăm să te autentifici din nou.");
        setIsSubmitting(false);
        return;
      }

      // Call the checkout API to create the order
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: Number(userId),
          cartItems: cartItems.map((item) => ({
            IdProdus: item.IdProdus,
            Cantitate: item.CartQuantity,
            Pret: item.Pret,
          })),
          shippingAddress,
          totalPrice: getTotal(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        // Show detailed error if available
        const errorMsg = result.details
          ? `${result.error} - ${JSON.stringify(result.details)}`
          : result.error || "Eroare la finalizarea comenzii";
        throw new Error(errorMsg);
      }

      // Order successfully created - clear the cart completely
      clearCart();

      // Show success toast notification
      showToast("Comandă plasată", "success", 3000);

      // Redirect to orders page after a short delay to show the toast
      setTimeout(() => {
        router.push("/Comenzi");
      }, 500);
    } catch (err: any) {
      console.error("Eroare la finalizarea comenzii:", err);
      setError(
        err.message ||
          "Eroare la finalizarea comenzii. Te rugăm să încerci din nou.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isClient || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full mx-auto"></div>
          <p className="text-xl text-gray-600">Se încarcă checkout...</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="text-6xl">🛒</div>
          <h1 className="text-4xl font-bold text-gray-800">
            Coșul tău este gol
          </h1>
          <p className="text-lg text-gray-600">
            Adaugă produse în coș pentru a continua cu checkout-ul
          </p>
          <Link
            href="/Produse"
            className="inline-block bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold py-3 px-8 rounded-full hover:shadow-xl transform hover:scale-105 transition-all"
          >
            Continuă cumpărăturile
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
            <div className="flex-1"></div>
            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
                🛍️ Finalizează comanda
              </h1>
              <p className="text-gray-600 text-lg">
                Revizuiește comanda și completează informațiile de plată
              </p>
            </div>
            <div className="flex-1 flex justify-center md:justify-end">
              <Link
                href="/Cos"
                className="inline-flex items-center px-6 py-3 bg-white/80 backdrop-blur-md border border-purple-200 text-purple-600 font-semibold rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 space-x-2"
              >
                <FontAwesomeIcon icon={faArrowLeft} />
                <span>Înapoi la coș</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 bg-red-100 border-2 border-red-300 rounded-2xl p-4 text-red-700 animate-fade-in-up">
            <p className="font-semibold">⚠️ {error}</p>
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Customer Info and Payment */}
          <div className="lg:col-span-2 space-y-8">
            {/* Customer Information */}
            <div
              className="animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              <CustomerInfo
                userData={userData}
                shippingAddress={shippingAddress}
                setShippingAddress={setShippingAddress}
              />
            </div>

            {/* Payment Information */}
            <div
              className="animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <PaymentForm
                selectedPaymentMethod={selectedPaymentMethod}
                setSelectedPaymentMethod={setSelectedPaymentMethod}
              />
            </div>

            {/* Action Buttons */}
            <div
              className="animate-fade-in-up space-y-4"
              style={{ animationDelay: "0.3s" }}
            >
              <button
                onClick={handleFinalizeOrder}
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 text-white font-bold text-lg py-4 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                    Se procesează...
                  </>
                ) : (
                  <>✅ Finalizează comanda</>
                )}
              </button>

              <Link
                href="/Cos"
                className="block text-center text-purple-600 hover:text-pink-500 font-semibold py-3 rounded-xl border-2 border-purple-200 hover:border-pink-300 transition-colors"
              >
                Editează coșul
              </Link>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div
            className="lg:col-span-1 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="sticky top-4 lg:top-24 z-10">
              <OrderSummary
                items={cartItems}
                subtotal={getSubtotal()}
                shippingCost={getShippingCost()}
                total={getTotal()}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notifications */}
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}
