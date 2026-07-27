import { asArray, asNumber, asString, readJson } from "@/lib/safe";

export interface Link {
  id: number;
  profile_id: number;
  title: string;
  url: string;
  icon: string;
  order: number;
  is_active: boolean;
  total_click: number;
}

/**
 * Raw payload from `GET /api/links/user/:id`.
 *
 * The Go model leaves `Title`, `URL` and `Order` without json tags, so they
 * come back capitalised; everything downstream uses the lowercase `Link` above.
 */
interface RawLink {
  id?: number;
  profile_id?: number;
  Title?: string;
  URL?: string;
  icon?: string;
  Order?: number;
  is_active?: boolean;
  total_click?: number;
}

function normalize(raw: RawLink): Link {
  return {
    id: asNumber(raw.id),
    profile_id: asNumber(raw.profile_id),
    title: asString(raw.Title),
    url: asString(raw.URL),
    icon: asString(raw.icon),
    order: asNumber(raw.Order),
    is_active: Boolean(raw.is_active),
    total_click: asNumber(raw.total_click),
  };
}

export async function fetchLinks(
  user_id: number,
  token: string
): Promise<Link[]> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/links/user/${user_id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch links");
    }

    const data = (await readJson(response)) as { links?: unknown } | null;

    // `links` is null for a user with no links yet.
    return asArray<RawLink>(data?.links).map(normalize);
  } catch (error) {
    console.error("Fetch links error:", error);
    throw error;
  }
}
