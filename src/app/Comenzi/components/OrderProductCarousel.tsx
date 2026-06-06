"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

interface Product {
  IdProdus: number;
  Denumire: string;
  Cantitate: number;
  Pret: number;
}

interface OrderProductCarouselProps {
  products: Product[];
}

export default function OrderProductCarousel({
  products,
}: OrderProductCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  // Update items per view based on screen size
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1); // Mobile: show 1 product
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2); // Tablet: show 2 products
      } else {
        setItemsPerView(3); // Desktop: show 3 products
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  const nextSlide = () => {
    if (currentIndex < products.length - itemsPerView) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < products.length - itemsPerView;

  // If there are 3 or fewer products on desktop (or 2 or fewer on tablet, 1 on mobile),
  // no need for carousel controls
  const showControls = products.length > itemsPerView;

  return (
    <div className="relative">
      {/* Previous Button */}
      {showControls && (
        <button
          onClick={prevSlide}
          disabled={!canGoPrev}
          className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center transition-all duration-300 ${
            canGoPrev
              ? "text-purple-600 hover:bg-purple-600 hover:text-white hover:scale-110"
              : "text-gray-300 cursor-not-allowed opacity-50"
          }`}
          aria-label="Previous products"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="text-sm" />
        </button>
      )}

      {/* Products Container */}
      <div className="overflow-hidden px-1">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
          }}
        >
          {products.map((product) => (
            <div
              key={product.IdProdus}
              className="flex-shrink-0 px-2"
              style={{ width: `${100 / itemsPerView}%` }}
            >
              <div className="bg-white rounded-lg border border-gray-200 p-3 hover:shadow-md transition-shadow duration-300">
                {/* Product Image - Smaller size */}
                <div className="relative w-full h-24 mb-2 bg-gray-50 rounded-md overflow-hidden">
                  <Image
                    src={`/Produse/${product.IdProdus}/image.png`}
                    alt={product.Denumire}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                {/* Product Info */}
                <div className="space-y-1">
                  <h5 className="font-semibold text-xs text-gray-800 line-clamp-2 min-h-[32px]">
                    {product.Denumire}
                  </h5>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">
                      Cantitate: <span className="font-semibold">{product.Cantitate}</span>
                    </span>
                  </div>
                  <div className="text-sm font-bold text-purple-700">
                    {product.Pret.toFixed(2)} Lei
                  </div>
                  <div className="text-xs text-gray-500 border-t border-gray-100 pt-1 mt-1">
                    Subtotal: {(product.Pret * product.Cantitate).toFixed(2)} Lei
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next Button */}
      {showControls && (
        <button
          onClick={nextSlide}
          disabled={!canGoNext}
          className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center transition-all duration-300 ${
            canGoNext
              ? "text-purple-600 hover:bg-purple-600 hover:text-white hover:scale-110"
              : "text-gray-300 cursor-not-allowed opacity-50"
          }`}
          aria-label="Next products"
        >
          <FontAwesomeIcon icon={faChevronRight} className="text-sm" />
        </button>
      )}

      {/* Pagination Dots (optional, shows current position) */}
      {showControls && products.length > itemsPerView && (
        <div className="flex justify-center gap-1.5 mt-3">
          {Array.from({
            length: Math.ceil(products.length - itemsPerView + 1),
          }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? "bg-purple-600 w-6"
                  : "bg-gray-300 hover:bg-purple-400"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
