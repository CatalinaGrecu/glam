import { NextRequest, NextResponse } from "next/server";
import { login } from "../../lib/db";
import { error } from "console";

export async function POST(request: NextRequest) {
  try {
    const { Username, Parola } = await request.json();

    // Normalize input
    const username = typeof Username === "string" ? Username.trim() : "";
    const parola = typeof Parola === "string" ? Parola.trim() : "";

    console.log("Login attempt for username:", username);

    if (!username || !parola) {
      return NextResponse.json(
        { error: "Username și parola sunt obligatorii." },
        { status: 400 },
      );
    }

    // Check credentials
    const result = await login(username, parola);

    console.log("Login result:", result);

    if (result.success) {
      const response = NextResponse.json({
        success: true,
        user: result.user,
        message: result.message,
      });

      response.cookies.set("userId", String(result.user), {
        path: "/",
        httpOnly: false,
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });
      return response;
    } else {
      // Return 200 with success=false to avoid browser 'Failed to load resource'
      // while still conveying the auth failure to the client app.
      console.log("Login failed:", result);
      return NextResponse.json(
        {
          success: false,
          message: result.message || "Date de autentificare incorecte.",
        },
        { status: 200 },
      );
    }
  } catch (error: any) {
    console.error("Error during login:", error);
    // Log stack trace and error details for debugging
    if (error instanceof Error) {
      console.error("Stack:", error.stack);
      return NextResponse.json(
        { error: true, message: error.message, details: error.stack },
        { status: 500 },
      );
    }
    return NextResponse.json(
      { error: true, message: JSON.stringify(error) },
      { status: 500 },
    );
  }
}
