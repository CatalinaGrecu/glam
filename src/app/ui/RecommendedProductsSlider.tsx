"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { addToCart } from "../lib/cart";
import { Produs } from "../types/Produs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingBag,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

interface Props {
  currentProductId?: number;
  categoryId?: number;
  excludeProductIds?: number[];
}

// Utility: Get recommended products based on category, excluding specified products
async function getRecommendedProducts(
  categoryId: number,
  excludeProductIds: number[]
): Promise<Produs[]> {
  const categoryIds = [categoryId];
  const cartProductIds = new Set(excludeProductIds);
  let recommended: Produs[] = [];

  try {
    const response = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        categoryIds: categoryIds,
        cartProductIds: Array.from(cartProductIds),
      }),
    });
    if (response.ok) {
      const products: Produs[] = await response.json();
      const filtered = products.filter((p) => !cartProductIds.has(p.IdProdus));
      recommended = recommended.concat(filtered);
    }
  } catch (err) {
    console.error(`Error fetching products for category ${categoryIds}:`, err);
  }

  return recommended;
}

const RecommendedProductsSlider: React.FC<Props> = ({
  currentProductId,
  categoryId,
  excludeProductIds = [],
}) => {
  const [recommended, setRecommended] = useState<Produs[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);

  // Update items per view based on screen size
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 768) {
        setItemsPerView(2);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(3);
      } else {
        setItemsPerView(4);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  useEffect(() => {
    const fetchRecommendedProducts = async () => {
      if (categoryId) {
        const excludeIds = currentProductId
          ? [currentProductId, ...excludeProductIds]
          : excludeProductIds;
        const recommended = await getRecommendedProducts(
          categoryId,
          excludeIds
        );
        setRecommended(recommended);
      }
    };
    fetchRecommendedProducts();
  }, [categoryId, currentProductId, excludeProductIds]);

  const nextSlide = () => {
    if (recommended && currentIndex < recommended.length - itemsPerView) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  if (recommended === null) {
    return (
      <div className="mt-12 text-center text-gray-400 py-8">
        Se încarcă produsele recomandate...
      </div>
    );
  }

  if (recommended.length === 0) {
    return null;
  }

  const canGoPrev = currentIndex > 0;
  const canGoNext =
    recommended && currentIndex < recommended.length - itemsPerView;

  return (
    <div className="mt-12 bg-gradient-to-br from-white/60 to-purple-50/60 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-xl">
      <h2 className="text-3xl font-serif font-bold text-gray-800 mb-6 text-center fade-in-up">
        Produse recomandate pentru tine
      </h2>

      <div className="relative">
        {/* Previous Button */}
        <button
          onClick={prevSlide}
          disabled={!canGoPrev}
          className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
            canGoPrev
              ? "text-purple-600 hover:bg-purple-600 hover:text-white hover:scale-110"
              : "text-gray-300 cursor-not-allowed opacity-50"
          }`}
          aria-label="Previous products"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="text-lg" />
        </button>

        {/* Products Grid */}
        <div className="overflow-hidden px-2">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {recommended.map((produs) => (
              <div
                key={produs.IdProdus}
                className="flex-shrink-0 px-3"
                style={{ width: `${100 / itemsPerView}%` }}
              >
                <div className="bg-white rounded-2xl shadow-lg border border-purple-100 p-5 flex flex-col h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {/* Product Image */}
                  <Link
                    href={`/ProdusPage?IdProdus=${produs.IdProdus}`}
                    className="relative aspect-square mb-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl overflow-hidden group"
                  >
                    <Image
                      src={`/Produse/${produs.IdProdus}/image.png`}
                      fill
                      alt={produs.Denumire}
                      className="object-contain p-4 group-hover:scale-110 transition-transform duration-300"
                    />
                  </Link>

                  {/* Product Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <Link
                        href={`/ProdusPage?IdProdus=${produs.IdProdus}`}
                        className="block text-center font-semibold text-gray-800 hover:text-purple-600 transition-colors duration-300 mb-2 line-clamp-2 text-sm"
                      >
                        {produs.Denumire}
                      </Link>

                      <div className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-3 text-center">
                        {produs.Pret} RON
                      </div>
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-2.5 px-3 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                      onClick={() => addToCart(produs)}
                    >
                      <FontAwesomeIcon
                        icon={faShoppingBag}
                        className="text-xs"
                      />
                      <span className="text-xs whitespace-nowrap">
                        Adaugă în coș
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          disabled={!canGoNext}
          className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
            canGoNext
              ? "text-purple-600 hover:bg-purple-600 hover:text-white hover:scale-110"
              : "text-gray-300 cursor-not-allowed opacity-50"
          }`}
          aria-label="Next products"
        >
          <FontAwesomeIcon icon={faChevronRight} className="text-lg" />
        </button>
      </div>

      {/* Dots Indicator */}
      {recommended.length > itemsPerView && (
        <div className="flex justify-center space-x-2 mt-6">
          {Array.from({
            length: Math.ceil(recommended.length - itemsPerView + 1),
          }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "bg-gradient-to-r from-purple-600 to-pink-500 w-8"
                  : "bg-gray-300 w-2 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default RecommendedProductsSlider;
