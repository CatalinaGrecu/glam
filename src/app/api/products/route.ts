import { NextRequest, NextResponse } from "next/server";
import { getProduse } from "../../lib/db";

export async function POST(request: NextRequest) {
  try {
    // searchParams will be an array of int category IDs

    const searchParams = await request.json();

    const categoryIds = searchParams.categoryIds || [];
    const cartProductIds = searchParams.cartProductIds || [];

    let products = await getProduse();
    if (categoryIds.length > 0) {
      products = products.filter((produs) =>
        categoryIds.includes(produs.IdCategorie.toString())
      );

      // Exclude products already in the cart
      products = products.filter(
        (produs) => !cartProductIds.includes(produs.IdProdus.toString())
      );
    }
    return NextResponse.json(products);
  } catch (error) {
    console.error("Error fetching products by category:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
