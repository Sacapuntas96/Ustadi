import { NextRequest, NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

export async function POST(req : NextRequest){
    try{

    
    const body = await req.json();

    const sql = neon(process.env.DATABASE_URL!);

    await sql`INSERT INTO listings (title, author_id, type, subject, location, grade, hourly_price, description) 
    VALUES (${body.title}, ${body.author_id}, ${body.type}, ${body.subject}, ${body.city}, ${body.grade}, ${Number(body.hourly_price)}, ${body.description});`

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