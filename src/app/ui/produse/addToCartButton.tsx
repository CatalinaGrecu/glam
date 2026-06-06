"use client";

import React, { useState } from "react";
import { addToCart } from "@/app/lib/cart";
import { Produs } from "@/app/types/Produs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faCheck, faX } from "@fortawesome/free-solid-svg-icons";

interface AddToCartButtonProps {
  produs: Produs;
}

enum AddToCartStatus {
  IDLE,
  ADDED,
  OUT_OF_STOCK,
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ produs }) => {
  const [addToCartStatus, setAddToCartStatus] = useState(AddToCartStatus.IDLE);

  const handleAddToCart = async () => {
    // Server-side check: block unauthenticated add
    if (
      typeof window !== "undefined" &&
      localStorage.getItem("isAuthenticated") !== "true"
    ) {
      // User not authenticated, silently return or redirect to login
      return;
    }
    try {
      const addResult = addToCart(produs);
      if (addResult) {
        setAddToCartStatus(AddToCartStatus.ADDED);
      }
      else
      {
        setAddToCartStatus(AddToCartStatus.OUT_OF_STOCK);
      }
      setTimeout(() => {
        setAddToCartStatus(AddToCartStatus.IDLE);
      }, 500);
    } catch (error) {
      console.error("Error adding product to cart:", error);
    }
  };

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
      onClick={handleAddToCart}
      disabled={produs.Cantitate === 0 || addToCartStatus != AddToCartStatus.IDLE}
      className={`w-full px-6 py-3 font-semibold rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-md 
        ${
          buttonBackgroundClass
        }
      `}
    >
      <FontAwesomeIcon
        icon={buttonIcon}
        className="text-sm"
      />
      <span>
        {buttonText}
      </span>
    </button>
  );
};

export default AddToCartButton;
