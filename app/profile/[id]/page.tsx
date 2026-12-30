import { Suspense } from "react";
import { ProfilePageSkeleton } from "@/components/Skeletons";
import { getPublicProfileData } from "@/lib/listings";
import { UserProfileContent } from "./ProfileClient";

export default function UserProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<ProfilePageSkeleton />}>
      <ProfileData params={params} />
    </Suspense>
  );
}

async function ProfileData({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getPublicProfileData(id);

  return (
    <UserProfileContent
      key={id}
      userId={id}
      initialProfile={data.profile}
      initialListings={data.listings}
    />
  );
}
