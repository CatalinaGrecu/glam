import { NextRequest, NextResponse } from "next/server";
import { updateUserPassword } from "../../../lib/db";

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { IdUtilizator, ParolaVeche, ParolaNoua } = body;

    if (!IdUtilizator) {
      return NextResponse.json(
        { error: "ID utilizator lipsă." },
        { status: 400 }
      );
    }

    if (!ParolaVeche || !ParolaNoua) {
      return NextResponse.json(
        { error: "Parola veche și parola nouă sunt obligatorii." },
        { status: 400 }
      );
    }

    // Passwords should not be the same
    if (ParolaVeche === ParolaNoua) {
      return NextResponse.json(
        { error: "Parola nouă trebuie să fie diferită de parola veche." },
        { status: 400 }
      );
    }

    // Validate password strength (example: at least 8 characters, including a number)
    const passwordRegex = /^(?=.*\d).{8,}$/;
    if (!passwordRegex.test(ParolaNoua)) {
      return NextResponse.json(
        {
          error:
            "Parola nouă trebuie să aibă cel puțin 8 caractere și să includă cel puțin o cifră.",
        },
        { status: 400 }
      );
    }

    const { success, error } = await updateUserPassword(
      IdUtilizator,
      ParolaVeche,
      ParolaNoua
    );

    if (!success) {
      return NextResponse.json(
        { error: "Eroare la schimbarea parolei: " + error },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Parola a fost schimbată cu succes!" },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: "Eroare la schimbarea parolei.", details: error.message },
      { status: 500 }
    );
  }
}
