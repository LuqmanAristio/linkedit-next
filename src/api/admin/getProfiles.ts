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

export async function fetchProfiles(id: number, token: string): Promise<Profile[]> {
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

    const data = await response.json();
    console.log(data);

    const profiles: Profile[] = (data.profiles || []).map((profile: {
      ID: number;
      Bio: string;
      Slug: string;
      Theme: string;
      Title: string;
      avatar_url: string;
      links: Link[];
      ProfileViewCount: number;
    }) => ({
      id: profile.ID,
      bio: profile.Bio || "",
      slug: profile.Slug || "",
      theme: profile.Theme || "",
      title: profile.Title || "",
      avatar: profile.avatar_url || "",
      total_link: (profile.links?.length ?? 0),
      profile_view_count: profile.ProfileViewCount || 0,
    }));

    return profiles;
  } catch (error) {
    console.error("Fetch user error:", error);
    throw error;
  }
}
