"use client";
import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  // Makeup brand logos (using text for now, but can be replaced with actual logo images)
  const brandLogos = [
    "Chanel",
    "Dior",
    "YSL",
    "MAC",
    "Sephora",
    "Urban Decay",
    "Too Faced",
    "Fenty Beauty",
    "Charlotte Tilbury",
    "NARS",
    "Anastasia Beverly Hills",
    "Rare Beauty",
    "Glossier",
    "Benefit",
    "Maybelline",
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-950 to-black relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-5 right-10 w-20 h-20 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-5 left-10 w-24 h-24 bg-gradient-to-r from-rose-400/10 to-purple-400/10 rounded-full blur-xl"></div>
      </div>

      <div className="relative">
        {/* Brand Carousel Section */}
        <div className="py-6 overflow-hidden">
          <div className="mb-4 text-center">
            <h3 className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Partenerii noștri de încredere
            </h3>
          </div>

          {/* Infinite scroll carousel */}
          <div className="relative">
            <div className="flex animate-scroll">
              {/* First set */}
              {brandLogos.map((brand, index) => (
                <div
                  key={`first-${index}`}
                  className="flex-shrink-0 mx-6 px-4 py-3 bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-xl border border-gray-600/30 backdrop-blur-sm hover:border-purple-400/50 transition-all duration-300"
                >
                  <span className="text-gray-300 font-medium text-sm whitespace-nowrap hover:text-purple-300 transition-colors">
                    {brand}
                  </span>
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {brandLogos.map((brand, index) => (
                <div
                  key={`second-${index}`}
                  className="flex-shrink-0 mx-6 px-4 py-3 bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-xl border border-gray-600/30 backdrop-blur-sm hover:border-purple-400/50 transition-all duration-300"
                >
                  <span className="text-gray-300 font-medium text-sm whitespace-nowrap hover:text-purple-300 transition-colors">
                    {brand}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="border-t border-gray-800 py-8 px-6">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Company Info */}
            <div className="text-center md:text-left">
              <p className="text-gray-200 font-semibold text-base mb-1">
                GC SRL
              </p>
              <p className="text-gray-400 text-sm">
                CUI: 12345678 &nbsp;|&nbsp; Reg. Com.: J40/1234/2026
              </p>
              <p className="text-gray-500 text-xs mt-1">
                &copy; 2026 GC SRL. Toate drepturile rezervate.
              </p>
            </div>

            {/* Social Links + Contact */}
            <div className="flex items-center gap-5">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-2xl"
              >
                <FontAwesomeIcon icon={faFacebook} />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-2xl"
              >
                <FontAwesomeIcon icon={faInstagram} />
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-gray-400 hover:text-red-500 transition-colors duration-300 text-2xl"
              >
                <FontAwesomeIcon icon={faYoutube} />
              </a>
              <Link
                href="/Contact"
                className="ml-2 px-4 py-2 rounded-full border border-gray-600 text-gray-300 text-sm font-medium hover:border-purple-400 hover:text-purple-300 transition-all duration-300"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
