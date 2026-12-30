import { NextResponse, NextRequest } from "next/server";
import { getListingDetail } from "@/lib/listings";

export async function GET(req: NextRequest) {
  const listingIdParam = req.nextUrl.searchParams.get("listing_id");
  const listingId = listingIdParam ? Number(listingIdParam) : NaN;

  if (!Number.isInteger(listingId) || listingId <= 0) {
    return NextResponse.json(
      { error: "A valid listing_id is required" },
      { status: 400 },
    );
  }

  const listing = await getListingDetail(listingId);
  return NextResponse.json(listing ? [listing] : []);
}