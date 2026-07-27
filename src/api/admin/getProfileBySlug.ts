import { asArray, asNumber, readJson } from "@/lib/safe";

export interface Link {
  id: number;
  profile_id: number;
  Title: string;
  URL: string;
  icon: string;
  Order: number;
  is_active: boolean;
  linkStyle: LinkStyle;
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
  backgroundGradient?: string;
}

export interface LinkStyle {
  LinkID: number;
  background_color: string;
  text_color: string;
  font: string;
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

    interface RawLink {
      id?: number;
      profile_id?: number;
      Title?: string;
      URL?: string;
      icon?: string;
      Order?: number;
      is_active?: boolean;
    }

    const data = (await readJson(response)) as {
      profile?: Record<string, unknown> | null;
      linkStyles?: unknown;
      profileStyle?: Record<string, string | undefined> | null;
    } | null;

    // A 200 with no profile body means the slug resolved to nothing usable;
    // fail loudly here rather than letting `undefined` reach the renderer.
    if (!data?.profile) {
      throw new Error(`Profile "${slug}" returned no data`);
    }

    const raw = data.profile as {
      ID?: number;
      Bio?: string;
      Slug?: string;
      Theme?: string;
      Title?: string;
      avatar_url?: string;
      links?: unknown;
    };
    const linkStyles = asArray<LinkStyle>(data.linkStyles);

    const profile: Profile = {
      id: asNumber(raw.ID),
      bio: raw.Bio || "",
      slug: raw.Slug || "",
      theme: raw.Theme || "",
      title: raw.Title || "",
      avatar: raw.avatar_url || "",
      // `links` is null for a page with no links yet.
      total_link: asArray(raw.links).length,
      links: asArray<RawLink>(raw.links).map((link) => {
        const matchedStyle = linkStyles.find(
          (style) => style.LinkID === link.id
        );

        return {
          id: asNumber(link.id),
          profile_id: asNumber(link.profile_id),
          Title: link.Title || "",
          URL: link.URL || "",
          icon: link.icon || "",
          Order: asNumber(link.Order),
          is_active: Boolean(link.is_active),
          // Links created before a style row existed still need the full shape.
          linkStyle: matchedStyle ?? {
            LinkID: asNumber(link.id),
            background_color: "",
            text_color: "",
            font: "",
          },
        };
      }),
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
        backgroundGradient: data.profileStyle?.background_gradient || "",
      },
    };

    return profile;
  } catch (error) {
    console.error("Fetch profile error:", error);
    throw error;
  }
}
