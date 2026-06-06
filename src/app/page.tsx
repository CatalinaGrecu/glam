import Image from "next/image";
import Link from "next/link";
import { Produs } from "./types/Produs";
import { query, getProduse } from "./lib/db";
import { json } from "stream/consumers";
import Product from "./ui/product";
import Hero from "./ui/home/hero";
import ProductCarousel from "./ui/home/productCarousel";

async function Home() {
  var result: Produs[] = [];

  await getProduse().then((produse) => {
    result = produse;
  });

  return (
    <div className="w-full">
      <Hero />
      <ProductCarousel />
    </div>
  );
}

export default Home;
