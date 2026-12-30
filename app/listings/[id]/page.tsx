import { Suspense } from "react";
import { ListingDetailPageSkeleton } from "@/components/Skeletons";
import { getListingDetail } from "@/lib/listings";
import { ListingPageContent } from "./ListingDetailClient";

export default function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<ListingDetailPageSkeleton />}>
      <ListingData params={params} />
    </Suspense>
  );
}

async function ListingData({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listingId = Number(id);
  const listing =
    Number.isInteger(listingId) && listingId > 0
      ? await getListingDetail(listingId)
      : null;

  return <ListingPageContent initialListing={listing} />;
}
