import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Profile, fetchProfileBySlug } from "@/api/admin/getProfileBySlug";
import { PublicProfileView } from "@/components/profile/publicProfileView";
import { mediaUrl } from "@/lib/profileStyle";

// Bio pages change whenever their owner edits them, so never serve them stale.
export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

async function loadProfile(slug: string): Promise<Profile | null> {
  try {
    return await fetchProfileBySlug(slug);
  } catch {
    return null;
  }
}

/**
 * Rendered on the server so link previews on WhatsApp, X, Discord and friends
 * actually show the creator's name, bio and avatar.
 */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const profile = await loadProfile(slug);

  if (!profile) {
    return { title: "Page not found", robots: { index: false } };
  }

  const title = profile.title || `@${profile.slug}`;
  const description =
    profile.bio || `All of @${profile.slug}'s links in one place.`;
  const image = mediaUrl(profile.avatar);

  return {
    title,
    description,
    alternates: { canonical: `/${profile.slug}` },
    openGraph: {
      type: "profile",
      title,
      description,
      url: `/${profile.slug}`,
      ...(image ? { images: [{ url: image }] } : null),
    },
    twitter: {
      card: "summary",
      title,
      description,
      ...(image ? { images: [image] } : null),
    },
  };
}

export default async function PublicProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const profile = await loadProfile(slug);

  if (!profile) notFound();

  return <PublicProfileView profile={profile} />;
}
