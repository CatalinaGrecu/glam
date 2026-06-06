import React from "react";
import Image from "next/image";
import { Produs } from "../../types/Produs";
import Link from "next/link";
import { getProduse } from "../../lib/db";
import { readFileSync } from "fs";

import DescriereProdus from '../ProdusPage/DescriereProdus';
import { DescriptionType } from "../../lib/Types"

// Enhanced Product Card Component
const ProductCard: React.FC<{ produs: Produs }> = ({ produs }) => {
  const imagePath = "/Produse/" + produs.IdProdus + "/image.png";
  const descriptionFilePath =
    "./public/Produse/" + produs.IdProdus + "/desc.txt";
  const description = readFileSync(descriptionFilePath, "utf-8");

  return (
    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-purple-100">
      {/* Product Image */}
      <div className="relative rounded-t-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-4">
        <div className="relative aspect-square w-full bg-white rounded-xl shadow-inner overflow-hidden">
          <Image
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
            src={imagePath}
            width={300}
            height={300}
            alt={produs.Denumire}
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Floating price tag */}
        <div className="absolute top-2 right-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg z-10">
          {produs.Pret} RON
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6 space-y-4">
        {/* Product Name */}
        <h3 className="text-xl font-bold text-gray-800 group-hover:text-purple-600 transition-colors duration-300 truncate">
          {produs.Denumire}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed h-12 overflow-hidden">
          {/* {description.slice(0, 250) + "..."} */}
          <DescriereProdus description={description} type={DescriptionType.SHORT} />
        </p>

        {/* CTA Button */}
        <Link
          className="block w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white text-center py-3 rounded-xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300 group-hover:from-pink-500 group-hover:to-purple-600"
          href={{
            pathname: "/ProdusPage",
            query: { IdProdus: produs.IdProdus },
          }}
        >
          <span className="flex items-center justify-center">
            <span>Vezi produs</span>
          </span>
        </Link>
      </div>
    </div>
  );
};

export default async function ProductCarousel() {
  var result: Produs[] = [];
  await getProduse().then((produse) => {
    // push 3 different random products
    for (let i = 0; i < 6; ) {
      var prod;
      do {
        prod = produse[Math.floor(Math.random() * produse.length)];
      } while (result.includes(prod));

      result.push(prod);
      i++;
    }
  });

  return (
    <section className="py-20 bg-gradient-to-br from-white via-purple-50 to-pink-50 relative">
      {/* Section Header */}
      <div className="container mx-auto px-4 mb-16 text-center">
        <div className="animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-800 mb-4">
            Produse
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
              {" "}
              Premium
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Descoperă selecția noastră atent selecționată de produse cosmetice
            premium esențiale care îți vor spori strălucirea naturală
          </p>
        </div>

        {/* Decorative Elements */}
        <div className="flex justify-center items-center space-x-4 mt-6">
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-purple-300"></div>
          <div className="w-16 h-0.5 bg-gradient-to-r from-purple-300 to-transparent"></div>
        </div>
      </div>

      {/* Products Carousel Container */}
      <div className="container mx-auto px-4">
        <div className="relative">
          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {result.slice(0, 3).map((produs, index) => (
              <div
                key={produs.IdProdus}
                className="animate-fade-in-up opacity-0"
                style={{
                  animationDelay: `${index * 200}ms`,
                  animationFillMode: "forwards",
                }}
              >
                <ProductCard produs={produs} />
              </div>
            ))}
          </div>

          {/* View All Products Button */}
          <div className="text-center mt-12">
            <Link
              href="/Produse"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <span>Vezi toate produsele</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-gradient-to-r from-purple-300 to-indigo-300 rounded-full opacity-20 blur-xl"></div>
      </div>
    </section>
  );
}
