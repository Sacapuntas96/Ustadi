import { NextRequest, NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";
import { auth } from "@/lib/auth/server";
import {
    DESCRIPTION_MAX_LENGTH,
    DESCRIPTION_MIN_LENGTH,
} from "@/lib/constants";

export async function POST(req : NextRequest){
    try{
    const { data: session } = await auth.getSession();
    if (!session?.user?.id) {
        return NextResponse.json(
            {error: "Non authentifié."},
            {status: 401}
        );
    }

    const sql = neon(process.env.DATABASE_URL!);

    const tutors = await sql`
        SELECT tutor_id
        FROM public.tutors
        WHERE tutor_id = ${session.user.id}
        LIMIT 1
    `;

    if (!tutors[0]) {
        return NextResponse.json(
            {error: "Seuls les professeurs peuvent publier une annonce."},
            {status: 403}
        );
    }

    const body = await req.json();
    const description =
        typeof body?.description === "string" ? body.description.trim() : null;

    if (description === null) {
        return NextResponse.json(
            {error: "Veuillez saisir une description valide."},
            {status: 400}
        );
    }

    if (description.length < DESCRIPTION_MIN_LENGTH) {
        return NextResponse.json(
            {error: `La description doit contenir au moins ${DESCRIPTION_MIN_LENGTH} caractères.`},
            {status: 400}
        );
    }

    if (description.length > DESCRIPTION_MAX_LENGTH) {
        return NextResponse.json(
            {error: `La description ne peut pas dépasser ${DESCRIPTION_MAX_LENGTH} caractères.`},
            {status: 400}
        );
    }

    await sql`INSERT INTO listings (title, author_id, type, subject, location, grade, hourly_price, description) 
    VALUES (${body.title}, ${session.user.id}, ${body.type}, ${body.subject}, ${body.city}, ${body.grade}, ${Number(body.hourly_price)}, ${description});`

    return NextResponse.json({ok: true}, {status: 201})
    }
    catch(error){
        console.error(error);
        return NextResponse.json(
            {error: "Impossible d’enregistrer l’annonce."},
            {status: 500}
        )
    }
}