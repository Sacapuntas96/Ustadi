import { NextResponse, NextRequest } from "next/server";
import { neon } from "@neondatabase/serverless";
import { auth } from "@/lib/auth/server";

export async function GET(req: NextRequest) {
  try {
    const tutorId = req.nextUrl.searchParams.get("id");
    if (!tutorId) {
      return NextResponse.json({ error: "Identifiant requis." }, { status: 400 });
    }

    const sql = neon(process.env.DATABASE_URL!);
    const tutors = await sql`
      SELECT *
      FROM public.tutors
      WHERE tutor_id = ${tutorId}
      LIMIT 1
    `;

    if (tutors[0]) {
      return NextResponse.json([{ ...tutors[0], role: "tutor" }]);
    }

    const students = await sql`
      SELECT *
      FROM public.students
      WHERE student_id = ${tutorId}
      LIMIT 1
    `;

    if (students[0]) {
      return NextResponse.json([{ ...students[0], role: "student" }]);
    }

    return NextResponse.json([]);
  } catch (error) {
    console.error("GET /api/profiles error:", error);
    return NextResponse.json(
      { error: "Impossible de charger le profil." },
      { status: 500 },
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { data: session } = await auth.getSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
    }

    const body = await req.json();
    const tutorId = typeof body.tutorId === "string" ? body.tutorId : "";
    if (!tutorId || tutorId !== session.user.id) {
      return NextResponse.json({ error: "Accès refusé." }, { status: 403 });
    }

    const firstName =
      typeof body.firstName === "string" ? body.firstName.trim() : "";
    const lastName =
      typeof body.lastName === "string" ? body.lastName.trim() : "";
    const mainSubject =
      typeof body.mainSubject === "string" ? body.mainSubject.trim() : "";
    const mainGrade =
      typeof body.mainGrade === "string" ? body.mainGrade.trim() : "";
    const bio = typeof body.bio === "string" ? body.bio.trim() : "";
    const role = body.role === "student" ? "student" : "tutor";

    if (!firstName || !lastName) {
      return NextResponse.json(
        { error: "Le prénom et le nom sont requis." },
        { status: 400 },
      );
    }

    const sql = neon(process.env.DATABASE_URL!);

    if (role === "student") {
      const students = await sql`
        UPDATE public.students
        SET
          first_name = ${firstName},
          last_name = ${lastName}
        WHERE student_id = ${tutorId}
        RETURNING *
      `;

      if (!students[0]) {
        return NextResponse.json({ error: "Profil élève introuvable." }, { status: 404 });
      }

      return NextResponse.json({ ...students[0], role: "student" });
    }

    const tutors = await sql`
      UPDATE public.tutors
      SET
        first_name = ${firstName},
        last_name = ${lastName},
        main_subject = ${mainSubject || null},
        main_grade = ${mainGrade || null},
        bio = ${bio || null}
      WHERE tutor_id = ${tutorId}
      RETURNING *
    `;

    if (!tutors[0]) {
      return NextResponse.json({ error: "Profil professeur introuvable." }, { status: 404 });
    }

    return NextResponse.json({ ...tutors[0], role: "tutor" });
  } catch (error) {
    console.error("PATCH /api/profiles error:", error);
    return NextResponse.json(
      { error: "Impossible de mettre à jour le profil." },
      { status: 500 },
    );
  }
}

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

    console.error("POST /api/profiles error:", error);
    return NextResponse.json(
      { error: "Impossible d’enregistrer le profil." },
      { status: 500 },
    );
  }
}