import { asArray, asNumber, asString, readJson } from "@/lib/safe";

interface Link {
  id: number;
  profile_id: number;
  Title: string;
  URL: string;
  Icon: string;
  Order: number;
  is_active: boolean;
}

export interface Profile {
  id: number;
  bio: string;
  slug: string;
  theme: string;
  title: string;
  avatar: string;
  total_link: number;
  profile_view_count: number;
}

interface RawProfile {
  ID?: number;
  Bio?: string;
  Slug?: string;
  Theme?: string;
  Title?: string;
  AvatarURL?: string;
  links?: Link[] | null;
  ProfileViewCount?: number;
}

export async function fetchProfiles(
  id: number,
  token: string
): Promise<Profile[]> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/profiles/${id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch profile");
    }

    const data = (await readJson(response)) as { profiles?: unknown } | null;

    // `profiles` is null for a user with no pages yet.
    return asArray<RawProfile | null>(data?.profiles)
      .filter((profile): profile is RawProfile => Boolean(profile))
      .map((profile) => ({
        id: asNumber(profile.ID),
        bio: asString(profile.Bio),
        slug: asString(profile.Slug),
        theme: asString(profile.Theme),
        title: asString(profile.Title),
        avatar: asString(profile.AvatarURL),
        total_link: asArray<Link>(profile.links).length,
        profile_view_count: asNumber(profile.ProfileViewCount),
      }));
  } catch (error) {
    console.error("Fetch profiles error:", error);
    throw error;
  }
}
