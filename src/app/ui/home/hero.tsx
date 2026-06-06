"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "../../lib/AuthContext";

export default function Hero() {
  const { isAuthenticated } = useAuth();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  return (
    <section className="relative h-[80vh] overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute top-1/3 right-20 w-24 h-24 bg-gradient-to-r from-purple-300 to-indigo-300 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-r from-rose-300 to-pink-300 rounded-full opacity-20 blur-xl"></div>
      </div>

      <div className="relative container mx-auto px-4 py-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-32 items-center justify-items-center min-h-[60vh] lg:ml-12">
          {/* Left Column - Main Content */}
          <div className="space-y-6 text-center lg:text-right lg:justify-self-end lg:pr-4 lg:ml-8">
            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="fade-in-up text-4xl lg:text-5xl xl:text-6xl font-serif font-black text-gray-800 leading-tight">
                Dezlănțuie
                <span className="block bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent mt-2">
                  Eul tău frumos
                </span>
              </h1>

              <p className="fade-in-up fade-in-up-delay-1 text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Descoperă produse cosmetice de lux care îți transformă
                frumusețea naturală în puritate
                <span className="font-semibold text-purple-600"> magică</span>
              </p>
            </div>

            {/* Call to Action */}
            <div className="fade-in-up fade-in-up-delay-2 flex flex-col sm:flex-row gap-6 justify-center lg:justify-start items-center">
              <Link
                href="/Produse"
                className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3"
              >
                <span>Explorează Colecția</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  ✨
                </span>
              </Link>

              {isMounted && (
                <Link
                  href={isAuthenticated ? "/Cont" : "/Autentificare"}
                  className="px-8 py-4 border-2 border-purple-300 text-purple-700 font-semibold rounded-full hover:bg-purple-50 transition-all duration-300 flex items-center justify-center space-x-3 hover:border-purple-400 hover:shadow-md transform hover:scale-105"
                >
                  <span>
                    {isAuthenticated ? "Contul meu" : "Autentifică-te"}
                  </span>
                  <span>{isAuthenticated ? "👤" : "💄"}</span>
                </Link>
              )}
            </div>

            {/* Stats Section */}
            <div className="fade-in-up fade-in-up-delay-3 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto lg:mx-0">
                <div className="text-center lg:text-left space-y-1">
                  <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                    500+
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    Clienți fericiți
                  </div>
                </div>
                <div className="text-center lg:text-left space-y-1">
                  <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                    50+
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    Produse Premium
                  </div>
                </div>
                <div className="text-center lg:text-left space-y-1">
                  <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                    100%
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    Natural & Fără aditivi
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Section */}
          <div className="flex justify-center lg:justify-self-start lg:pl-8">
            <div className="relative">
              {/* Main Perfume Image */}
              <div className="floating relative z-10">
                <div className="relative w-80 h-80 lg:w-[350px] lg:h-[350px] xl:w-[350px] xl:h-[350px]">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-20 blur-3xl"></div>
                  <Image
                    src="/Imagini/perfume.png"
                    width={500}
                    height={500}
                    alt="Luxury Beauty Products"
                    className="relative z-10 rounded-3xl shadow-2xl object-contain w-full h-full p-4"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
