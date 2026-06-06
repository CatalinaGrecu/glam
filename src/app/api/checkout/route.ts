import { NextRequest, NextResponse } from "next/server";
import {
  creareComandaDirecta,
  adaugareProdusInComandaDirecta,
} from "../../lib/db";

export async function POST(request: NextRequest) {
  try {
    const { userId, cartItems, shippingAddress, totalPrice } =
      await request.json();

    console.log("Checkout request:", {
      userId,
      cartItemsCount: cartItems?.length,
      totalPrice,
      shippingAddress,
    });

    // Validate input
    if (!userId || !cartItems || cartItems.length === 0 || !shippingAddress) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Create order in database
    const orderResult = await creareComandaDirecta(
      userId,
      shippingAddress,
      totalPrice,
    );
    if (!orderResult.success) {
      console.error("Failed to create order:", orderResult.error);
      return NextResponse.json(
        { error: orderResult.error || "Failed to create order" },
        { status: 500 },
      );
    }

    const orderId = orderResult.data;
    console.log("Order created with ID:", orderId);

    // Add each product to the order
    let productsAdded = 0;
    let productErrors = [];

    for (const item of cartItems) {
      const productResult = await adaugareProdusInComandaDirecta(
        orderId,
        item.IdProdus,
        item.Cantitate,
      );

      if (productResult.success) {
        productsAdded++;
        console.log(`Product ${item.IdProdus} added to order ${orderId}`);
      } else {
        productErrors.push({
          product: item.IdProdus,
          error: productResult.error,
        });
        console.error(
          `Failed to add product ${item.IdProdus}:`,
          productResult.error,
        );
      }
    }

    console.log(
      `Order finalized: ${productsAdded}/${cartItems.length} products added`,
    );

    // If all products were added successfully
    if (productsAdded === cartItems.length) {
      return NextResponse.json({
        success: true,
        message: "Comandă plasată cu succes!",
        orderId,
      });
    } else if (productsAdded > 0) {
      // Some products were added but not all
      return NextResponse.json({
        success: true,
        message: "Comandă plasată parțial cu succes!",
        orderId,
        warning: `${productsAdded}/${cartItems.length} produse au fost adăugate în comandă`,
      });
    } else {
      // No products were added
      console.error("Product errors:", productErrors);
      return NextResponse.json(
        {
          error: "Failed to add products to order",
          details: productErrors,
        },
        { status: 500 },
      );
    }
  } catch (error: any) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: error.message || "Checkout failed" },
      { status: 500 },
    );
  }
}
