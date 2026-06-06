import { NextRequest, NextResponse } from "next/server";
import { query } from "../../lib/db";
import { creareUtilizator } from "../../lib/db";

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { Nume, Prenume, Telefon, email, Username, Parola, Adresa } = data;

    // Basic validation
    if (
      !Nume ||
      !Prenume ||
      !Telefon ||
      !email ||
      !Username ||
      !Parola ||
      !Adresa
    ) {
      return NextResponse.json(
        { error: "Toate câmpurile sunt obligatorii." },
        { status: 400 }
      );
    }

    // check that email has valid format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Adresa de email nu este validă." },
        { status: 400 }
      );
    }

    // check that phone number is valid (only digits, min 7, max 15 characters)
    const phoneRegex = /^\d{7,15}$/;
    if (!phoneRegex.test(Telefon)) {
      return NextResponse.json(
        { error: "Numărul de telefon nu este valid." },
        { status: 400 }
      );
    }


    // Insert user into database
    // use stored procedure 'CreareUtilizator' with (Nume, Prenume, Telefon, email, Username, Parola, Adresa)
    

    const result = await creareUtilizator(Nume, Prenume, Telefon, email, Username, Parola, Adresa);


    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }   

    console.log("User registered successfully:", { Nume, Prenume, Telefon, email, Username });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Error registering user:", error);
    return NextResponse.json(
      { error: "Eroare la înregistrare." },
      { status: 500 }
    );
  }
}
