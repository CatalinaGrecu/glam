import { NextRequest, NextResponse } from "next/server";
import { getProdus, query } from "../../lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 },
      );
    }

    console.log("Fetching orders for user:", userId);

    // Query orders directly from database
    const ordersResult = await query(
      "SELECT IdComanda, IdUtilizator, DataComenzii, Stare, Pret FROM Comenzi WHERE IdUtilizator = ? ORDER BY DataComenzii DESC",
      [Number(userId)],
    );

    if (!Array.isArray(ordersResult)) {
      return NextResponse.json({ success: true, data: [] });
    }

    console.log("Found orders:", ordersResult);

    // Fetch detailed information for each order
    const ordersWithDetails = await Promise.all(
      (ordersResult as any[]).map(async (order) => {
        try {
          // Get products in the order
          const productsResult = await query(
            "SELECT IdProdus, Cantitate FROM produse_comanda WHERE IdComanda = ?",
            [order.IdComanda],
          );

          console.log(`Order ${order.IdComanda} products:`, productsResult);

          let products: any[] = [];
          if (Array.isArray(productsResult)) {
            // Fetch product details for each product in the order
            products = await Promise.all(
              (productsResult as any[]).map(async (p) => {
                const product = await getProdus(p.IdProdus);
                return {
                  IdProdus: p.IdProdus,
                  Denumire: product?.Denumire || "Unknown",
                  Pret: product?.Pret || 0,
                  Cantitate: p.Cantitate,
                };
              }),
            );
          }

          // Map integer status to English status
          const statusMap: Record<number, string> = {
            1: "Processing", // Plasata
            2: "Shipped", // În livrare
            3: "Delivered", // Livrată
            4: "Cancelled", // Anulata
          };

          const mappedStatus = statusMap[order.Stare] || "Processing";

          console.log(
            `Order ${order.IdComanda} status mapping: ${order.Stare} -> ${mappedStatus}`,
          );

          return {
            IdComanda: order.IdComanda,
            DataComenzii: order.DataComenzii,
            Stare: mappedStatus,
            Pret: order.Pret,
            Produse: products,
          };
        } catch (error) {
          console.error(
            `Error fetching details for order ${order.IdComanda}:`,
            error,
          );
          return null;
        }
      }),
    );

    // Filter out any null values from failed requests
    const successfulOrders = ordersWithDetails.filter(
      (order) => order !== null,
    );

    console.log("Total successful orders:", successfulOrders.length);

    return NextResponse.json({
      success: true,
      data: successfulOrders,
      count: successfulOrders.length,
    });
  } catch (error: any) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch orders" },
      { status: 500 },
    );
  }
}
