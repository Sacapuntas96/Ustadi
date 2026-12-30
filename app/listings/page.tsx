import { Suspense } from "react";
import { ListingsPageSkeleton } from "@/components/Skeletons";
import { getPaginatedListings } from "@/lib/listings";
import { ListingsBrowser } from "./ListingsBrowser";

type SearchParams = Record<string, string | string[] | undefined>;

export default function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <Suspense fallback={<ListingsPageSkeleton />}>
      <ListingsData searchParams={searchParams} />
    </Suspense>
  );
}

async function ListingsData({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const subject = typeof params.subject === "string" ? params.subject : "";
  const query = typeof params.query === "string" ? params.query : "";
  const initialData = await getPaginatedListings(
    {
      subject: subject || null,
      location: null,
      grade: null,
      type: null,
      query: query.trim() || null,
      minPrice: null,
      maxPrice: null,
    },
    1,
  );

  return (
    <ListingsBrowser
      initialListings={initialData.listings}
      initialTotal={initialData.total}
      initialSubject={subject}
      initialQuery={query}
    />
  );
}
