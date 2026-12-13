import { neon } from "@neondatabase/serverless";
import { NextResponse, NextRequest } from "next/server";

export async function GET(req : NextRequest){
    const sql = neon(process.env.DATABASE_URL!);

    const listing_id = req.nextUrl.searchParams?.get("author_id");
      const subject = req.nextUrl.searchParams?.get("subject");
      const location = req.nextUrl.searchParams?.get("location");
      const grade = req.nextUrl.searchParams?.get("grade");
      const type = req.nextUrl.searchParams?.get("type");
      const min_price = Number(req.nextUrl.searchParams?.get("min_price")) || 0;
      const max_price = Number(req.nextUrl.searchParams?.get("max_price")) || 0;
      const query = req.nextUrl.searchParams?.get("query");

      interface variable_holder{
        listing_id: string,
        subject: string,
        location: string,
        grade: string,
        type: string,
        query?: string,
        min_price?: number,
        max_price?: number,
      }

      const variables : variable_holder = {
        listing_id: listing_id || "",
        subject: subject || "", 
        location: location || "",
        grade: grade || "",
        type: type || "",
      };
      let conditions = [];

      let command = "SELECT * FROM listings";
      if (
        Object.values(variables).some((element) => element == "") ||
        query ||
        min_price ||
        max_price
      ) {
        command = command + " WHERE ";
      }

      for (const [key, value] of Object.entries(variables)) {
        if (value) {
          conditions.push(` ${key} = ? `);
        }
      }

      if (query) {
        conditions.push(` title COLLATE Latin1_General_CI_AI LIKE ? `);
        variables["query"] = "%" + query + "%";
      }

      if (min_price != 0) {
        conditions.push(` hourly_price >= ? `);
        variables["min_price"] = min_price;
      }
      if (max_price != 0) {
        conditions.push(` hourly_price <= ? `);
        variables["max_price"] = max_price;
      }

      command = command + conditions.join("AND");

    const listings = await sql`SELECT * FROM listings;`;
    

    return NextResponse.json(listings);
}