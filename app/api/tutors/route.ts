import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";
import { resourceLimits } from "worker_threads";

export async function GET(req: NextRequest) {
  const sql = neon(process.env.DATABASE_URL!);

  const id = Number(req.nextUrl.searchParams.get("id"));

  const result =
    await sql`SELECT first_name, last_name FROM tutors WHERE (${id}::int IS NULL OR  user_id = ${id});`;

  return NextResponse.json(result);
}
