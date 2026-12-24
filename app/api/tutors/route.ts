import { NextResponse, NextRequest } from "next/server";
import { neon } from "@neondatabase/serverless";

export async function POST(req: NextRequest) {
  try {
    const sql = neon(process.env.DATABASE_URL!);
    const body = await req.json();

    const phone =
      typeof body.phoneNumber === "string" && /^\d+$/.test(body.phoneNumber)
        ? Number(body.phoneNumber)
        : null;
    const birthDate =
      typeof body.birthDate === "string" && body.birthDate.trim() !== ""
        ? body.birthDate.trim()
        : null;

    if (!body.userId || !body.email || !body.firstName || !body.lastName) {
      return NextResponse.json(
        { error: "Champs de profil incomplets." },
        { status: 400 },
      );
    }

    if (body.role === "tutor") {
      if (phone === null) {
        return NextResponse.json(
          { error: "Numéro de téléphone requis." },
          { status: 400 },
        );
      }

      await sql`
        INSERT INTO public.tutors (
          tutor_id,
          first_name,
          last_name,
          email,
          birth_date,
          phone_number
        )
        VALUES (
          ${body.userId},
          ${body.firstName},
          ${body.lastName},
          ${body.email},
          ${birthDate},
          ${phone}
        )
      `;

      return NextResponse.json({ ok: true }, { status: 201 });
    }

    if (body.role === "student") {
      await sql`
        INSERT INTO public.students (
          student_id,
          first_name,
          last_name,
          email,
          birth_date,
          phone_number
        )
        VALUES (
          ${body.userId},
          ${body.firstName},
          ${body.lastName},
          ${body.email},
          ${birthDate},
          ${phone}
        )
      `;

      return NextResponse.json({ ok: true }, { status: 201 });
    }

    return NextResponse.json(
      { error: "Type de compte invalide." },
      { status: 400 },
    );
  } catch (error: unknown) {
    const pgError = error as { code?: string; cause?: { code?: string } };
    const code = pgError?.code ?? pgError?.cause?.code;

    if (code === "23505") {
      return NextResponse.json(
        { error: "Un profil existe déjà pour cet utilisateur." },
        { status: 409 },
      );
    }

    console.error("POST /api/sign-up error:", error);
    return NextResponse.json(
      { error: "Impossible d’enregistrer le profil." },
      { status: 500 },
    );
  }
}