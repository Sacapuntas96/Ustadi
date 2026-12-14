import { NextResponse, NextRequest } from "next/server";
import { neon } from "@neondatabase/serverless";

export async function GET(req : NextRequest){
    const sql = neon(process.env.DATABASE_URL!);

    const user_id = req.nextUrl.searchParams.get("id");

    const listing = await sql`SELECT listing_id, title, publish_date, author_id, type, subject, location, grade, hourly_price, description FROM listings WHERE (${user_id}::int IS NULL OR author_id = ${user_id});`;

    return NextResponse.json(listing);
}