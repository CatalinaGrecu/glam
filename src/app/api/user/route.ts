import { NextRequest, NextResponse } from "next/server";
import { getUserData, updateUserData } from "../../lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    console.log("Fetching user with ID:", id);

    if (!id) {
      return NextResponse.json(
        { error: "ID utilizator lipsă." },
        { status: 400 }
      );
    }

    // Try with IdUtilizator (correct column name)
    const { success, data, error} = await getUserData(Number(id));

    if (success == false) {
      console.error("Error from getUserData:", error);
      return NextResponse.json(
        { error: "Eroare la încărcarea utilizatorului: " + error },
        { status: 500 }
      );
    }
    
    if (success && data) {
      const user = data as any;

      // Map database fields to expected format
      const userData = {
        IdUtilizator: data.IdUtilizator,
        Nume: data.Nume,
        Prenume: data.Prenume,
        Telefon: data.Telefon,
        email: data.email,
        Username: data.Username,
        Adresa: data.Adresa,
      };

      console.log("Mapped user data:", userData);
      return NextResponse.json(userData);
    } else {
      console.log("No user found with ID:", id);
      return NextResponse.json(
        { error: "Utilizatorul nu a fost găsit." },
        { status: 404 }
      );
    }
  } catch (error: any) {
    console.error("Error fetching user:", error);
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      code: error.code,
    });
    return NextResponse.json(
      {
        error: "Eroare la încărcarea utilizatorului.",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    console.log("Updating user with data:", body);

    const { IdUtilizator, Nume, Prenume, Telefon, email, Adresa } =
      body;

    if (!IdUtilizator) {
      return NextResponse.json(
        { error: "ID utilizator lipsă." },
        { status: 400 }
      );
    }

    // Validate required fields
    if (!Nume || !Prenume || !email || !Telefon) {
      return NextResponse.json(
        { error: "Toate câmpurile obligatorii trebuie completate." },
        { status: 400 }
      );
    }

    // Build update query - using IdUtilizator as the actual column name
    const { success, error } = await updateUserData(
      IdUtilizator,
      Nume,
      Prenume,
      Telefon,
      email,
      Adresa
    );

    if (success == false) {
      console.error("Error from updateUserData:", error);
      return NextResponse.json(
        { error: "Eroare la actualizarea profilului: " + error },
        { status: 500 }
      );
    }   
    return NextResponse.json(
      {
        success: true,
        message: "Profilul a fost actualizat cu succes!",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error updating user:", error);
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      code: error.code,
    });
    return NextResponse.json(
      {
        error: "Eroare la actualizarea profilului.",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
