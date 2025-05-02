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
  bio: string;
  slug: string;
  theme: string;
  title: string;
  avatar: string;
  total_link: number;
}

export async function fetchProfiles(id: number, token: string): Promise<Profile[]> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/profiles/${id}`,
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

    const data = await response.json();

    const profiles: Profile[] = (data.profiles || []).map((profile: {
      Bio: string;
      Slug: string;
      Theme: string;
      Title: string;
      avatar_url: string;
      links: Link[];
    }) => ({
      bio: profile.Bio || "",
      slug: profile.Slug || "",
      theme: profile.Theme || "",
      title: profile.Title || "",
      avatar: profile.avatar_url || "",
      total_link: (profile.links?.length ?? 0),
    }));

    return profiles;
  } catch (error) {
    console.error("Fetch user error:", error);
    throw error;
  }
}
