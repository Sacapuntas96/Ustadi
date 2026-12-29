import { NextResponse, NextRequest } from "next/server";
import { neon } from "@neondatabase/serverless";

export async function POST(req: NextRequest) {
  try {
    const sql = neon(process.env.DATABASE_URL!);

    const body = await req.json();
    if (body.role == "tutor") {            
      await sql` 
            INSERT INTO public.tutors (
            tutor_id,
            first_name,
            email,
            last_name,
            birth_date,
            phone_number
            )
            VALUES(
        ${body.userId},
          ${body.firstName},
          ${body.email},
          ${body.lastName},
          ${body.birthDate},
          ${body.phoneNumber})`;

      return NextResponse.json({ ok: true }, { status: 201 });
    } else if (body.role == "student") {
      await sql` 
            INSERT INTO public.students (
            student_id,
            first_name,
            email,
            last_name,
            birth_date,
            phone_number
            )
            VALUES(
        ${body.userId},
          ${body.firstName},
          ${body.email},
          ${body.lastName},
          ${body.birthDate},
          ${body.phoneNumber})`;

      return NextResponse.json({ ok: true }, { status: 201 });
    }
    return NextResponse.json(
      { error: "Type de compte invalide." },
      { status: 400 },
    );
  } catch (error) {
    console.error("POST /api/profiles/create error:", error);
    return NextResponse.json(
      { error: "Impossible d’enregistrer le profil." },
      { status: 500 },
    );
  }
}
