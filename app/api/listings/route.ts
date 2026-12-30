import { neon } from "@neondatabase/serverless";
import { NextResponse, NextRequest } from "next/server";
import { getPaginatedListings } from "@/lib/listings";

export async function GET(req: NextRequest) {
  const sql = neon(process.env.DATABASE_URL!);

  const listing_id = req.nextUrl.searchParams.get("listing_id");
  const subject = req.nextUrl.searchParams.get("subject");
  const location = req.nextUrl.searchParams.get("location");
  const grade = req.nextUrl.searchParams.get("grade");
  const type = req.nextUrl.searchParams.get("type");
  const min_price = req.nextUrl.searchParams.get("min_price");
  const max_price = req.nextUrl.searchParams.get("max_price");
  const query = req.nextUrl.searchParams.get("query");
  const author_id = req.nextUrl.searchParams.get("author_id");

  const pageParam = req.nextUrl.searchParams.get("page");
  if (pageParam !== null) {
    const page = Number(pageParam);
    if (!Number.isInteger(page) || page < 1) {
      return NextResponse.json({ error: "Invalid page." }, { status: 400 });
    }

    const minimum = min_price ? Number(min_price) : 0;
    const maximum = max_price ? Number(max_price) : 0;
    const result = await getPaginatedListings(
      {
        subject,
        location,
        grade,
        type,
        query,
        minPrice: Number.isFinite(minimum) && minimum > 0 ? minimum : null,
        maxPrice: Number.isFinite(maximum) && maximum > 0 ? maximum : null,
      },
      page,
    );

    return NextResponse.json(result);
  }

  const final_query = query ? `%${query}%` : null;

  const final_min = min_price ? (Number(min_price) == 0 ? null : Number(min_price)) : null;
  const final_max = max_price ? (Number(max_price) == 0 ? null : Number(max_price)) : null;

  const listings = await sql`
      SELECT listing_id, title, publish_date, author_id, type, subject, location, grade, hourly_price, description
      FROM listings
      WHERE (${listing_id}::int IS NULL OR listing_id = ${listing_id})
        AND (${author_id}::text IS NULL OR author_id = ${author_id})
        AND (${subject}::text IS NULL OR subject = ${subject})
        AND (${location}::text IS NULL OR location = ${location})
        AND (${grade}::text IS NULL OR grade = ${grade})
        AND (${type}::text IS NULL OR type = ${type})
        AND (${final_query}::text IS NULL OR title ILIKE ${final_query})
        AND (${final_min}::numeric IS NULL OR hourly_price >= ${final_min})
        AND (${final_max}::numeric IS NULL OR hourly_price <= ${final_max})
    `;

  return NextResponse.json(listings);
}
