interface Link {
  id: number;
  profile_id: number;
  Title: string;
  URL: string;
  icon: string;
  Order: number;
  is_active: number;
}

export interface Profile {
  id: number;
  bio: string;
  slug: string;
  theme: string;
  title: string;
  avatar: string;
  total_link: number;
  links: Link[];
}

export async function fetchProfileBySlug(slug: string): Promise<Profile> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/profile/${slug}`,
      {
        method: "GET",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch profile");
    }

    const data = await response.json();

    const profile: Profile = {
      id: data.profile.ID,
      bio: data.profile.Bio || "",
      slug: data.profile.Slug || "",
      theme: data.profile.Theme || "",
      title: data.profile.Title || "",
      avatar: data.profile.avatar_url || "",
      total_link: data.profile.links?.length ?? 0,
      links: (data.profile.links || []).map(
        (link: {
          id: number;
          profile_id: number;
          Title: string;
          URL: string;
          icon: string;
          Order: number;
          is_active: number;
        }) => ({
          id: link.id,
          profile_id: link.profile_id,
          Title: link.Title || "",
          URL: link.URL || "",
          icon: link.icon || "",
          Order: link.Order,
          is_active: link.is_active,
        })
      ),
    };

    return profile;
  } catch (error) {
    console.error("Fetch profile error:", error);
    throw error;
  }
}
