"use client";

import React, { useState, useEffect } from "react";
import { addToCart } from "../lib/cart";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faTrash,
  faPlus,
  faMinus,
  faShoppingBag,
  faStar,
  faHeart,
  faCreditCard,
  faTag,
} from "@fortawesome/free-solid-svg-icons";
import RecommendedProductsSlider from "./RecommendedProductsSlider";
import {
  getCart,
  removeFromCart,
  clearCart,
  cartEventEmitter,
} from "../lib/cart";
import { Produs } from "../types/Produs";
import { CartProdus } from "../types/CartProdus";
import { getCookie } from "cookies-next";
import { useRouter } from "next/navigation";

interface CartItem extends Produs {
  CartQuantity: number;
}

export default function CosPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  const loadCartItems = async () => {
    try {
      const cart = getCart();

      if (cart.length === 0) {
        console.log("⚠️ Cart is empty, stopping here");
        setCartItems([]);
        return;
      }

      const itemsWithDetails: CartItem[] = [];

      for (let i = 0; i < cart.length; i++) {
        const cartItem = cart[i];
        try {
          const response = await fetch(`/api/product?id=${cartItem.IdProdus}`);

          if (!response.ok) {
            console.log(
              `❌ API response not OK for product ${cartItem.IdProdus}:`,
              response.status,
            );
            continue;
          }

          const product = await response.json();

          if (product && !product.error) {
            const cartItemWithDetails = {
              ...product,
              CartQuantity: cartItem.Cantitate,
            };
            itemsWithDetails.push(cartItemWithDetails);
          } else {
            console.log(
              `❌ No valid product data for ID: ${cartItem.IdProdus}`,
              product,
            );
          }
        } catch (productError) {
          console.error(
            `💥 Error fetching product ${cartItem.IdProdus} via API:`,
            productError,
          );
        }
      }

      setCartItems(itemsWithDetails);
    } catch (error) {
      console.error(
        "❌ Error details:",
        error instanceof Error ? error.message : String(error),
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Produs) => {
    addToCart(product);
  };

  const handleRemoveFromCart = (product: Produs) => {
    removeFromCart(product, false);
  };

  const handlerRemoveAllFromCart = (product: Produs) => {
    removeFromCart(product, true);
  };

  const handleClearCart = () => {
    clearCart();
  };

  const getTotalPrice = () => {
    return cartItems.reduce(
      (total, item) => total + item.Pret * item.CartQuantity,
      0,
    );
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.CartQuantity, 0);
  };

  console.log(
    "🎯 Render state - isClient:",
    isClient,
    "loading:",
    loading,
    "cartItems:",
    cartItems,
  );

  // Debug render state
  console.log("🎯 Render state:", {
    isClient,
    loading,
    cartItemsLength: cartItems.length,
    cartItems: cartItems.map((item) => ({
      id: item.IdProdus,
      name: item.Denumire,
      qty: item.CartQuantity,
    })),
  });

  useEffect(() => {
    // Redirect if not authenticated
    const userId = getCookie("userId");
    if (!userId) {
      router.push("/Autentificare");
      return;
    }
    setIsClient(true);
    loadCartItems();

    const onCartUpdated = () => {
      loadCartItems();
    };

    cartEventEmitter.on("cartUpdated", onCartUpdated);

    return () => {
      cartEventEmitter.off("cartUpdated", onCartUpdated);
    };
  }, []);

  if (!isClient || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full mx-auto"></div>
          <p className="text-xl text-gray-600">Se încarcă coșul...</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 relative">
        {/* Background decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full opacity-20 blur-xl"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-purple-300 to-indigo-300 rounded-full opacity-20 blur-xl"></div>
        </div>

        <div className="relative container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="text-8xl mb-8">🛍️</div>
            <h1 className="text-4xl lg:text-5xl font-serif font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
              Coșul tău este gol
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Descoperă colecția noastră de produse premium și creează-ți rutina
              perfectă de frumusețe
            </p>
            <div className="space-y-4">
              <Link
                href="/Produse"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 space-x-3"
              >
                <FontAwesomeIcon icon={faShoppingBag} />
                <span>Explorează produsele</span>
                <FontAwesomeIcon icon={faStar} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute top-1/3 right-20 w-24 h-24 bg-gradient-to-r from-purple-300 to-indigo-300 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-r from-rose-300 to-pink-300 rounded-full opacity-20 blur-xl"></div>
      </div>

      <div className="relative container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 fade-in-up">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
            <div className="flex-1"></div>
            <div className="text-center space-y-4">
              <h1 className="text-4xl lg:text-5xl font-serif font-black text-gray-800 leading-tight">
                Coșul tău
                <span className="block bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent mt-2">
                  GLAM
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                {getTotalItems()} {getTotalItems() === 1 ? "produs" : "produse"}{" "}
                în coș
              </p>
            </div>
            <div className="flex-1 flex justify-center md:justify-end">
              <Link
                href="/Produse"
                className="inline-flex items-center px-6 py-3 bg-white/80 backdrop-blur-md border border-purple-200 text-purple-600 font-semibold rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 space-x-2"
              >
                <FontAwesomeIcon icon={faArrowLeft} />
                <span>Continuă cumpărăturile</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item, index) => (
                <div
                  key={item.IdProdus}
                  className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/50 p-6 fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center space-x-6">
                    {/* Product Image */}
                    <div className="relative w-24 h-24 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl overflow-hidden shadow-inner">
                      <Image
                        src={`/Produse/${item.IdProdus}/image.png`}
                        width={96}
                        height={96}
                        alt={item.Denumire}
                        className="w-full h-full object-contain p-2"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 space-y-2">
                      <Link
                        href={`/ProdusPage?IdProdus=${item.IdProdus}`}
                        className="block hover:text-purple-600 transition-colors duration-300"
                      >
                        <h3 className="text-lg font-semibold text-gray-800">
                          {item.Denumire}
                        </h3>
                      </Link>
                      <div className="space-y-1">
                        {item.CartQuantity > 1 ? (
                          <>
                            <p className="text-sm text-gray-600">
                              Preț unitar: {item.Pret.toFixed(2)} RON
                            </p>
                            <p className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                              Total:{" "}
                              {(item.Pret * item.CartQuantity).toFixed(2)} RON
                            </p>
                          </>
                        ) : (
                          <p className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                            {item.Pret.toFixed(2)} RON
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2 bg-gray-100 rounded-full p-1">
                        <button
                          onClick={() => handleRemoveFromCart(item)}
                          className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-red-500 hover:shadow-lg transition-all duration-300"
                        >
                          <FontAwesomeIcon icon={faMinus} className="text-sm" />
                        </button>
                        <span className="w-12 text-center font-semibold text-gray-800">
                          {item.CartQuantity}
                        </span>
                        <button
                          onClick={() => handleAddToCart(item)}
                          disabled={item.CartQuantity >= item.Cantitate}
                          className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-green-500 hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <FontAwesomeIcon icon={faPlus} className="text-sm" />
                        </button>
                      </div>

                      {/* Remove Item */}
                      <button
                        onClick={() => {
                          // Remove all quantities of this item
                          handlerRemoveAllFromCart(item);
                        }}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors duration-300"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </div>
                  </div>

                  {/* Stock Warning */}
                  {item.CartQuantity >= item.Cantitate && (
                    <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-xl">
                      <p className="text-yellow-700 text-sm font-medium">
                        ⚠️ Stoc limitat: {item.Cantitate} bucăți disponibile
                      </p>
                    </div>
                  )}
                </div>
              ))}
              {/* Clear Cart Button */}
              <div className="text-center pt-4">
                <button
                  onClick={handleClearCart}
                  className="inline-flex items-center px-6 py-3 border-2 border-red-300 text-red-600 font-semibold rounded-full hover:bg-red-50 transition-all duration-300 space-x-2"
                >
                  <FontAwesomeIcon icon={faTrash} />
                  <span>Golește coșul</span>
                </button>
              </div>
              {/* Recommended Products Slider */}
              <RecommendedProductsSlider cartItems={cartItems} />
              {/* ...existing code... */}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 p-6 space-y-6 sticky top-24">
                <h2 className="text-2xl font-serif font-bold text-gray-800">
                  Sumar comandă
                </h2>

                <div className="space-y-3">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span>{getTotalPrice().toFixed(2)} RON</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Livrare</span>
                    <span className="text-green-600 font-semibold">
                      Gratuită
                    </span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between text-xl font-bold text-gray-800">
                      <span>Total</span>
                      <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                        {getTotalPrice().toFixed(2)} RON
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Link
                    href="/Plata"
                    className="w-full block bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    <div className="flex items-center justify-center space-x-3">
                      <FontAwesomeIcon icon={faCreditCard} />
                      <span>Finalizează comanda</span>
                      <FontAwesomeIcon icon={faStar} />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
