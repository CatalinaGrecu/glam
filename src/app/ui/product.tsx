"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCookie, setCookie } from "cookies-next";
import { Produs } from "../types/Produs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faEye } from "@fortawesome/free-solid-svg-icons";
import AddToCartButton from "./produse/addToCartButton";

const Product: React.FC<{ produs: Produs }> = ({ produs }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  const imagePath = "/Produse/" + produs.IdProdus + "/image.png";
  const descriptionFilePath =
    "./public/Produse/" + produs.IdProdus + "/desc.txt";
  // const description = readFileSync(descriptionFilePath, "utf-8"); // Removed: not available on client side

  useEffect(() => {
    setIsAuthenticated(localStorage.getItem("isAuthenticated") === "true");
  }, []);

  if (isAuthenticated === null) {
    return null;
  }

  return (
    <div className="group relative bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-300 border border-white/50 overflow-hidden h-full flex flex-col">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-pink-50/50 to-rose-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>

      {/* Floating decoration */}
      <div className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-60"></div>
      <div className="absolute top-6 right-8 w-2 h-2 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full opacity-40"></div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Image Container */}
        <Link
          href={{
            pathname: "/ProdusPage",
            query: { IdProdus: produs.IdProdus },
          }}
          className="relative mb-6 mx-auto cursor-pointer"
        >
          <div className="relative w-48 h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 p-4 group-hover:scale-105 transition-transform duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-2xl"></div>
            <Image
              className="relative z-10 w-full h-full object-contain rounded-xl"
              src={imagePath}
              width={200}
              height={200}
              alt={produs.Denumire}
            />
          </div>
        </Link>

        {/* Content */}
        <div className="flex-grow flex flex-col space-y-4">
          {/* Product Name */}
          <Link
            href={{
              pathname: "/ProdusPage",
              query: { IdProdus: produs.IdProdus },
            }}
            className="cursor-pointer"
          >
            <h3 className="text-2xl font-serif font-bold text-gray-800 leading-tight text-center group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300">
              {produs.Denumire}
            </h3>
          </Link>

          {/* Description */}
          <div className="flex-grow">
            <p className="text-gray-600 text-sm leading-relaxed text-center line-clamp-3">
              {produs.Descriere ? produs.Descriere.slice(0, 80) : ""}
              {produs.Descriere && produs.Descriere.length > 80 && "..."}
            </p>
          </div>

          {/* Price */}
          <div className="text-center py-2">
            <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {produs.Pret}
            </span>
            <span className="text-lg text-gray-600 ml-1">RON</span>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 space-y-3">
            {isAuthenticated ? (
              <>
                <AddToCartButton produs={produs} />
                <Link
                  href={{
                    pathname: "/ProdusPage",
                    query: { IdProdus: produs.IdProdus },
                  }}
                  className="block w-full"
                >
                  <button className="w-full px-6 py-2 bg-white/80 backdrop-blur-md border border-purple-200 text-purple-600 font-semibold rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 group-hover:border-purple-300">
                    <FontAwesomeIcon icon={faEye} className="text-sm" />
                    <span>Vezi produsul</span>
                  </button>
                </Link>
              </>
            ) : (
              <Link
                href={{
                  pathname: "/ProdusPage",
                  query: { IdProdus: produs.IdProdus },
                }}
                className="block w-full"
              >
                <button className="w-full px-6 py-2 bg-white/80 backdrop-blur-md border border-purple-200 text-purple-600 font-semibold rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 group-hover:border-purple-300">
                  <FontAwesomeIcon icon={faEye} className="text-sm" />
                  <span>Vezi produsul</span>
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
