import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req : NextRequest){
    const sql = neon(process.env.DATABASE_URL!);

    const content = req.nextUrl.searchParams.get("content");

}