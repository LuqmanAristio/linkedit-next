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
  style: ProfileStyle;
}

export interface ProfileStyle {
  backgroundColor: string;
  backgroundImage: string;
  bioColor: string;
  titleColor: string;
  font: string;
  slugColor?: string;
  bioBackgroundColor?: string;
  titleBackgroundColor?: string;
  slugBackgroundColor?: string;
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
      style: {
        backgroundColor: data.profileStyle?.background_color || "",
        backgroundImage: data.profileStyle?.background_image || "",
        bioColor: data.profileStyle?.bio_color || "",
        titleColor: data.profileStyle?.title_color || "",
        slugColor: data.profileStyle?.slug_color || "",
        bioBackgroundColor: data.profileStyle?.bio_background_color || "",
        titleBackgroundColor: data.profileStyle?.title_background_color || "",
        slugBackgroundColor: data.profileStyle?.slug_background_color || "",
        font: data.profileStyle?.font || "",
      },
    };

    return profile;
  } catch (error) {
    console.error("Fetch profile error:", error);
    throw error;
  }
}
