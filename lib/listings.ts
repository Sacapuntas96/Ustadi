import { neon } from "@neondatabase/serverless";
import { LISTINGS_PER_PAGE } from "@/lib/constants";

export interface ListingFilters {
  subject: string | null;
  location: string | null;
  grade: string | null;
  type: string | null;
  query: string | null;
  minPrice: number | null;
  maxPrice: number | null;
}

export interface ListingRecord {
  listing_id: number;
  title: string;
  publish_date: string;
  author_id: string;
  type: string;
  subject: string;
  location: string;
  grade: string;
  hourly_price: number;
  description: string;
  first_name?: string | null;
  last_name?: string | null;
}

export interface PublicProfileData {
  profile: PublicProfileRecord | null;
  listings: ListingRecord[];
}

export interface PublicProfileRecord {
  first_name?: string | null;
  last_name?: string | null;
  main_subject?: string | null;
  main_grade?: string | null;
  bio?: string | null;
  age?: number | null;
  join_date?: string | Date | null;
  birth_date?: string | null;
  role: "student" | "tutor";
}

export async function getPublicProfileData(
  userId: string,
): Promise<PublicProfileData> {
  const sql = neon(process.env.DATABASE_URL!);
  const [tutors, students] = await Promise.all([
    sql`
      SELECT *
      FROM public.tutors
      WHERE tutor_id = ${userId}
      LIMIT 1
    `,
    sql`
      SELECT *
      FROM public.students
      WHERE student_id = ${userId}
      LIMIT 1
    `,
  ]);

  if (tutors[0]) {
    const tutor = tutors[0] as Omit<PublicProfileRecord, "role">;
    const listings = await sql`
      SELECT listing_id, title, publish_date, author_id, type, subject, location, grade, hourly_price, description
      FROM listings
      WHERE author_id = ${userId}
      ORDER BY publish_date DESC, listing_id DESC
    `;
    return {
      profile: { ...tutor, role: "tutor" },
      listings: listings as ListingRecord[],
    };
  }

  if (students[0]) {
    return {
      profile: {
        ...(students[0] as Omit<PublicProfileRecord, "role">),
        role: "student",
      },
      listings: [],
    };
  }

  return { profile: null, listings: [] };
}

export async function getPaginatedListings(
  filters: ListingFilters,
  page: number,
) {
  const sql = neon(process.env.DATABASE_URL!);
  const offset = (page - 1) * LISTINGS_PER_PAGE;
  const search = filters.query ? `%${filters.query}%` : null;

  const [listings, count] = await Promise.all([
    sql`
      SELECT listing_id, title, publish_date, author_id, type, subject, location, grade, hourly_price, description
      FROM listings
      WHERE (${filters.subject}::text IS NULL OR subject = ${filters.subject})
        AND (${filters.location}::text IS NULL OR location = ${filters.location})
        AND (${filters.grade}::text IS NULL OR grade = ${filters.grade})
        AND (${filters.type}::text IS NULL OR type = ${filters.type})
        AND (${search}::text IS NULL OR title ILIKE ${search})
        AND (${filters.minPrice}::numeric IS NULL OR hourly_price >= ${filters.minPrice})
        AND (${filters.maxPrice}::numeric IS NULL OR hourly_price <= ${filters.maxPrice})
      ORDER BY publish_date DESC, listing_id DESC
      LIMIT ${LISTINGS_PER_PAGE}
      OFFSET ${offset}
    `,
    sql`
      SELECT COUNT(*)::int AS total
      FROM listings
      WHERE (${filters.subject}::text IS NULL OR subject = ${filters.subject})
        AND (${filters.location}::text IS NULL OR location = ${filters.location})
        AND (${filters.grade}::text IS NULL OR grade = ${filters.grade})
        AND (${filters.type}::text IS NULL OR type = ${filters.type})
        AND (${search}::text IS NULL OR title ILIKE ${search})
        AND (${filters.minPrice}::numeric IS NULL OR hourly_price >= ${filters.minPrice})
        AND (${filters.maxPrice}::numeric IS NULL OR hourly_price <= ${filters.maxPrice})
    `,
  ]);

  return {
    listings: listings as ListingRecord[],
    total: Number(count[0]?.total ?? 0),
  };
}

export async function getListingDetail(listingId: number) {
  const sql = neon(process.env.DATABASE_URL!);
  const listings = await sql`
    SELECT
      listings.listing_id,
      listings.title,
      listings.publish_date,
      listings.author_id,
      listings.type,
      listings.subject,
      listings.location,
      listings.grade,
      listings.hourly_price,
      listings.description,
      tutors.first_name,
      tutors.last_name
    FROM listings
    LEFT JOIN public.tutors ON tutors.tutor_id = listings.author_id
    WHERE listings.listing_id = ${listingId}
    LIMIT 1
  `;

  return (listings[0] as ListingRecord | undefined) ?? null;
}
