"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "../lib/AuthContext";
import { usePathname, useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faBars,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import { getCartLength, cartEventEmitter } from "../lib/cart";

export default function Navbar() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartSize, setCartSize] = useState(0);
  const { isAuthenticated, setIsAuthenticated } = useAuth();
  const pathName = usePathname();
  const [isMounted, setIsMounted] = useState(false);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);

  const handleLogout = () => {
    // Remove SPA auth state
    if (typeof window !== "undefined") {
      localStorage.removeItem("isAuthenticated");
      setIsAuthenticated(false);
    }
    router.push("/");
  };

  let navLinks: { href: string; label: string }[] = [
    { href: "/", label: "Pagina principală" },
    { href: "/Produse", label: "Produse" },
  ];

  useEffect(() => {
    setIsAuthenticated(localStorage.getItem("isAuthenticated") === "true");
    setCartSize(getCartLength());
    setIsMounted(true);

    const handleCartUpdate = (cart: any) => {
      setCartSize(cart.length);
    };
    cartEventEmitter.on("cartUpdated", handleCartUpdate);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // navLinks = [
  //   { href: "/", label: "Pagina principală" },
  //   { href: "/Produse", label: "Produse" },
  //   ...(!isAuthenticated
  //     ? [{ href: "/Autentificare", label: "Autentificare" }]
  //     : [{ href: "/Inregistrare", label: "Înregistrare"}]),
  //   ...(isAuthenticated ? [{ href: "/Cont", label: "Cont" }] : []),
  // ];

  if (isMounted === false) {
    return (
      <nav className="w-full bg-gradient-to-r from-pink-100 via-purple-50 to-indigo-100 shadow-lg backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="flex items-center">
                <div className="relative">
                  {/* Animated GLAM text */}
                  <div className="flex items-center space-x-1">
                    {["G", "L", "A", "M"].map((letter, index) => (
                      <span
                        key={letter}
                        className={`magical-letter magical-letter-${index} text-3xl font-serif font-black tracking-wider bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent group-hover:scale-110 transition-all duration-300`}
                        style={{
                          filter:
                            "drop-shadow(0 2px 4px rgba(236, 72, 153, 0.3))",
                          fontFamily:
                            "'Playfair Display', 'Times New Roman', serif",
                        }}
                      >
                        {letter}
                      </span>
                    ))}
                  </div>
                  {/* Floating makeup particles */}
                  <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                    <div
                      className="absolute top-0 left-1 animate-bounce text-xs"
                      style={{
                        animationDelay: "0.5s",
                        animationDuration: "2s",
                      }}
                    ></div>
                    <div
                      className="absolute bottom-1 right-0 animate-bounce text-xs"
                      style={{
                        animationDelay: "0.5s",
                        animationDuration: "1.5s",
                      }}
                    ></div>
                  </div>
                </div>
                <span className="text-lg text-gray-600 ml-3 font-medium group-hover:text-purple-600 transition-colors duration-300">
                  by Grecu Cătălina
                </span>
              </div>
            </Link>
          </div>
        </div>
      </nav>
    );
  }

  if (isAuthenticated === false) {
    // Remove individual auth links when not authenticated
    // navLinks.push( { href: "/Inregistrare", label: "Înregistrare" } );
    // navLinks.push( { href: "/Autentificare", label: "Autentificare" } );
  }

  // We'll render a dedicated Account dropdown when authenticated
  // instead of a plain "Cont" link inside navLinks.

  return (
    <nav className="w-full bg-gradient-to-r from-pink-100 via-purple-50 to-indigo-100 shadow-lg backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="flex items-center">
              <div className="relative">
                {/* Animated GLAM text */}
                <div className="flex items-center space-x-1">
                  {["G", "L", "A", "M"].map((letter, index) => (
                    <span
                      key={letter}
                      className={`magical-letter magical-letter-${index} text-3xl font-serif font-black tracking-wider bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent group-hover:scale-110 transition-all duration-300`}
                      style={{
                        filter:
                          "drop-shadow(0 2px 4px rgba(236, 72, 153, 0.3))",
                        fontFamily:
                          "'Playfair Display', 'Times New Roman', serif",
                      }}
                    >
                      {letter}
                    </span>
                  ))}
                </div>
                {/* Floating makeup particles */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                  <div
                    className="absolute top-0 left-1 animate-bounce text-xs"
                    style={{
                      animationDelay: "0.5s",
                      animationDuration: "2s",
                    }}
                  ></div>
                  <div
                    className="absolute bottom-1 right-0 animate-bounce text-xs"
                    style={{
                      animationDelay: "0.5s",
                      animationDuration: "1.5s",
                    }}
                  ></div>
                </div>
              </div>
              <span className="text-lg text-gray-600 ml-3 font-medium group-hover:text-purple-600 transition-colors duration-300">
                by Grecu Cătălina
              </span>
            </div>
          </Link>
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 relative overflow-hidden group ${
                  pathName === link.href
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform scale-105"
                    : "text-gray-700 hover:text-purple-600 hover:bg-white/70 hover:shadow-md"
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                {pathName !== link.href && (
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                )}
              </Link>
            ))}

            {/* Contul meu dropdown for authenticated users */}
            {isAuthenticated && (
              <div
                className="relative ml-1"
                onMouseEnter={() => setIsAccountDropdownOpen(true)}
                onMouseLeave={() => setIsAccountDropdownOpen(false)}
              >
                <Link
                  href="/Cont"
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-300 relative overflow-hidden group ${
                    pathName === "/Cont" || pathName === "/Comenzi"
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform scale-105"
                      : "text-gray-700 hover:text-purple-600 hover:bg-white/70 hover:shadow-md"
                  }`}
                >
                  <span className="relative z-10">Contul meu</span>
                  {pathName !== "/Cont" && pathName !== "/Comenzi" && (
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  )}
                </Link>

                {isAccountDropdownOpen && (
                  <div className="absolute right-0 top-full pt-2 w-56 z-50">
                    <div className="bg-white rounded-xl shadow-xl border border-purple-100 overflow-hidden">
                      <Link
                        href="/Comenzi"
                        className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:text-purple-600 transition-all duration-300 font-medium"
                      >
                        Comenzile mele
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Contul meu dropdown for unauthenticated users */}
            {!isAuthenticated && (
              <div
                className="relative ml-1"
                onMouseEnter={() => setIsAccountDropdownOpen(true)}
                onMouseLeave={() => setIsAccountDropdownOpen(false)}
              >
                <button className="px-4 py-2 rounded-full font-medium transition-all duration-300 relative overflow-hidden group text-gray-700 hover:text-purple-600 hover:bg-white/70 hover:shadow-md">
                  <span className="relative z-10">Contul meu</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </button>

                {isAccountDropdownOpen && (
                  <div className="absolute right-0 top-full pt-2 w-56 z-50">
                    <div className="bg-white rounded-xl shadow-xl border border-purple-100 overflow-hidden">
                      <Link
                        href="/Inregistrare"
                        className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:text-purple-600 transition-all duration-300 font-medium"
                      >
                        Înregistrare
                      </Link>
                      <Link
                        href="/Autentificare"
                        className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:text-purple-600 transition-all duration-300 font-medium border-t border-purple-50"
                      >
                        Autentificare
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Cart and Logout for authenticated users */}
            {isAuthenticated && (
              <>
                <Link
                  href="/Cos"
                  className={`relative p-3 rounded-full transition-all duration-300 ml-2 ${
                    pathName === "/Cos"
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform scale-105"
                      : "text-gray-700 hover:text-purple-600 hover:bg-white/70 hover:shadow-md"
                  }`}
                >
                  <FontAwesomeIcon icon={faShoppingCart} className="text-xl" />
                  {cartSize > 0 && (
                    <div className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full w-6 h-6 flex justify-center items-center text-xs font-bold shadow-lg">
                      <span>{cartSize}</span>
                    </div>
                  )}
                </Link>
                <button
                  onClick={handleLogout}
                  className="ml-4 px-4 py-2 rounded-full font-medium bg-gradient-to-r from-pink-400 to-purple-500 text-white shadow-md hover:scale-105 transition-all duration-300"
                >
                  Iesire
                </button>
              </>
            )}
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Mobile Cart (only for authenticated users) */}
            {isAuthenticated && (
              <Link
                href="/Cos"
                className={`relative p-2 rounded-full transition-all duration-300 ${
                  pathName === "/Cos"
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                    : "text-gray-700"
                }`}
              >
                <FontAwesomeIcon icon={faShoppingCart} />
                {cartSize > 0 && (
                  <div className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex justify-center items-center text-xs font-bold">
                    {cartSize}
                  </div>
                )}
              </Link>
            )}
            <button
              onClick={toggleMenu}
              className="p-2 rounded-lg text-gray-700 hover:text-purple-600 hover:bg-white/70 transition-all duration-300"
            >
              <FontAwesomeIcon
                icon={isMenuOpen ? faTimes : faBars}
                className="text-xl"
              />
            </button>
          </div>
        </div>
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/30 bg-white/90 backdrop-blur-md rounded-b-xl shadow-xl">
            <div className="px-4 py-6 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    pathName === link.href
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                      : "text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile Account Menu for unauthenticated users */}
              {!isAuthenticated && (
                <div className="pt-2 border-t border-purple-100">
                  <div className="text-sm font-semibold text-gray-500 px-4 py-2">
                    Contul meu
                  </div>
                  <Link
                    href="/Autentificare"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl font-medium transition-all duration-300 text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                  >
                    Autentificare
                  </Link>
                  <Link
                    href="/Inregistrare"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl font-medium transition-all duration-300 text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                  >
                    Înregistrare
                  </Link>
                </div>
              )}

              {/* Mobile Account Menu for authenticated users */}
              {isAuthenticated && (
                <div className="pt-2 border-t border-purple-100">
                  <Link
                    href="/Cont"
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                      pathName === "/Cont"
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                        : "text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                    }`}
                  >
                    Contul meu
                  </Link>
                  <Link
                    href="/Comenzi"
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                      pathName === "/Comenzi"
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                        : "text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                    }`}
                  >
                    Comenzile mele
                  </Link>
                </div>
              )}

              {/* Mobile Logout for authenticated users */}
              {isAuthenticated && (
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="w-full mt-2 px-4 py-3 rounded-xl font-medium bg-gradient-to-r from-pink-400 to-purple-500 text-white shadow-md hover:scale-105 transition-all duration-300"
                >
                  Iesire
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
