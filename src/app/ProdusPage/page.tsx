import { getProdus } from "../lib/db";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { readFileSync } from "fs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faShoppingCart,
  faCheck,
  faBox,
} from "@fortawesome/free-solid-svg-icons";

import AddToCartBTN from "../ui/afisareProdus/addToCartBtn";
import DescriereProdus from "../ui/ProdusPage/DescriereProdus";
import ProductRecommendations from "./ProductRecommendations";

type Props = {
  params: {};
  searchParams: { [key: string]: string | undefined };
};

export default async function ProdusPage(props: Props) {
  const searchParams = props.searchParams;
  const productIdStr = searchParams["IdProdus"];
  const productId = Number.parseInt(
    productIdStr == undefined ? "0" : productIdStr
  );

  const produs = await getProdus(productId);

  if (!produs) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="text-6xl mb-4">😢</div>
          <h1 className="text-4xl font-serif font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
            Produs inexistent!
          </h1>
          <p className="text-xl text-gray-600">
            Ne pare rău, produsul căutat nu a fost găsit.
          </p>
          <Link
            href="/Produse"
            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 space-x-2"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            <span>Înapoi la produse</span>
          </Link>
        </div>
      </div>
    );
  }

  // Read product description
  let description = "Descriere indisponibilă";
  try {
    const descriptionFilePath = `./public/Produse/${produs.IdProdus}/desc.txt`;
    description = readFileSync(descriptionFilePath, "utf-8");
  } catch (error) {
    console.log(`Description not found for product ${produs.IdProdus}`);
  }

  const photoUrl = `/Produse/${produs.IdProdus}/image.png`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute top-1/3 right-20 w-24 h-24 bg-gradient-to-r from-purple-300 to-indigo-300 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-r from-rose-300 to-pink-300 rounded-full opacity-20 blur-xl"></div>
      </div>

      <div className="relative container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-8 fade-in-up">
          <Link
            href="/Produse"
            className="inline-flex items-center px-6 py-3 bg-white/80 backdrop-blur-md border border-purple-200 text-purple-600 font-semibold rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 space-x-2"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            <span>Înapoi la produse</span>
          </Link>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left Column - Product Image */}
            <div className="fade-in-up">
              <div className="relative bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 p-8">
                {/* Main Product Image */}
                <div className="relative aspect-square w-full bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl overflow-hidden shadow-inner">
                  <Image
                    src={photoUrl}
                    width={600}
                    height={600}
                    alt={produs.Denumire}
                    className="w-full h-full object-contain p-4 hover:scale-105 transition-transform duration-500"
                  />

                  {/* Floating badges */}
                  <div className="absolute top-4 right-4 space-y-2">
                    <div
                      className={`${
                        produs.Cantitate === 0
                          ? "bg-gradient-to-r from-red-500 to-red-600"
                          : produs.Cantitate <= 5
                          ? "bg-gradient-to-r from-orange-500 to-orange-600"
                          : "bg-gradient-to-r from-green-500 to-emerald-500"
                      } text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg flex items-center space-x-1`}
                    >
                      <FontAwesomeIcon icon={faCheck} className="text-xs" />
                      <span>
                        {produs.Cantitate === 0
                          ? "Stoc epuizat"
                          : produs.Cantitate <= 5
                          ? `Stoc limitat (${produs.Cantitate})`
                          : "În stoc"}
                      </span>
                    </div>
                    <div className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      Premium
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Product Details */}
            <div className="space-y-8 fade-in-up fade-in-up-delay-1">
              {/* Product Title & Price */}
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-5xl font-serif font-black text-gray-800 leading-tight">
                  {produs.Denumire}
                </h1>

                {/* Price */}
                <div className="flex items-baseline space-x-3">
                  <span className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                    {produs.Pret} RON
                  </span>
                </div>
              </div>

              {/* Stock Status */}
              <div className="flex items-center space-x-3">
                <FontAwesomeIcon
                  icon={faBox}
                  className={`${
                    produs.Cantitate === 0
                      ? "text-red-600"
                      : produs.Cantitate <= 5
                      ? "text-orange-600"
                      : "text-green-600"
                  } text-lg`}
                />
                <span
                  className={`${
                    produs.Cantitate === 0
                      ? "text-red-600"
                      : produs.Cantitate <= 5
                      ? "text-orange-600"
                      : "text-green-600"
                  } font-semibold`}
                >
                  {produs.Cantitate === 0
                    ? "Stoc epuizat"
                    : produs.Cantitate <= 5
                    ? `Stoc limitat (${produs.Cantitate} bucăți)`
                    : `În stoc (${produs.Cantitate} bucăți)`}
                </span>
              </div>

              {/* Description */}
              <div className="space-y-4">
                <h3 className="text-2xl font-serif font-bold text-gray-800">
                  Descriere
                </h3>
                <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/50">
                  <DescriereProdus description={description} type={null} />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <div className="flex space-x-4">
                  {/* <button
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3"
                    disabled={produs.Cantitate === 0}
                    onClick={() => addToCart(produs)}
                  >
                    <FontAwesomeIcon
                      icon={faShoppingCart}
                      className="text-lg"
                    />
                    <span>Adaugă în coș</span>
                  </button> */}
                  <AddToCartBTN {...produs}>
                    {/* Children can go here if needed */}
                  </AddToCartBTN>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Products Slider */}
          <div className="mt-16">
            <ProductRecommendations
              productId={produs.IdProdus}
              categoryId={produs.IdCategorie}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
