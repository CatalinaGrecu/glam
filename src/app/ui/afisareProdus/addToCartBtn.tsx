"use client";

import { addToCart } from "@/app/lib/cart";
import { Produs } from "@/app/types/Produs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faCheck, faX } from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect } from "react";

enum AddToCartStatus {
  IDLE,
  ADDED,
  OUT_OF_STOCK,
}

export default function AddToCartBTN(
  props: Produs & { children?: React.ReactNode }
) {
  const { children, ...produs } = props;
  const [addToCartStatus, setAddToCartStatus] = useState(AddToCartStatus.IDLE);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    setIsAuthenticated(localStorage.getItem("isAuthenticated") === "true");
  }, []);

  const handleAddToCart = () => {
    try {
      const addResult = addToCart(produs);
      if (addResult) {
        setAddToCartStatus(AddToCartStatus.ADDED);        
      } else {
        setAddToCartStatus(AddToCartStatus.OUT_OF_STOCK);
      }

      // Reset the button state after 2 seconds
      setTimeout(() => {
        setAddToCartStatus(AddToCartStatus.IDLE);
      }, 1000);
    } catch (error) {
      console.error("Error adding product to cart:", error);
    }
  };

  // Don't render the button if user is not authenticated
  if (!isAuthenticated) {
    return null;
  }

  let buttonBackgroundClass = "";
  let buttonText = "";
  let buttonIcon;

  switch (addToCartStatus) {
    case AddToCartStatus.ADDED:
      buttonBackgroundClass = "bg-gradient-to-r from-green-500 to-emerald-500 text-white";    
      buttonText = "Adăugat în coș!";
      buttonIcon = faCheck;
      break;
    case AddToCartStatus.OUT_OF_STOCK:
      buttonBackgroundClass = "bg-red-500 text-white";
      buttonText = "Stoc epuizat";
      buttonIcon = faX;
      break;
    default:
      buttonBackgroundClass = "bg-gradient-to-r from-purple-600 to-pink-500 text-white group-hover:from-purple-700 group-hover:to-pink-600";
      buttonText = "Adaugă în coș";      
      buttonIcon = faShoppingCart;
      break;
  }

  return (
    <button
      className={`flex-1 font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-lg 
        ${buttonBackgroundClass}`}
      disabled={produs.Cantitate === 0 || addToCartStatus != AddToCartStatus.IDLE}
      onClick={handleAddToCart}
    >
      {children}
      <FontAwesomeIcon
        icon={buttonIcon}
        className="text-lg"
      />
      <span>
        {buttonText}
      </span>
    </button>
  );
}
