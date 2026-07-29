import { asArray, readJson } from "@/lib/safe";

/**
 * Analytics arrives as raw events, not pre-aggregated buckets.
 *
 * The dashboard needs the same underlying data at several shapes — a 30-day
 * total, the 30 days before that to compare against, a daily bar chart, a
 * per-page monthly area chart — and deriving those in the client from one
 * fetch is cheaper than an endpoint per shape.
 */
export interface ViewEvent {
  profileId: number;
  /** Epoch milliseconds. */
  at: number;
}

export interface ClickEvent {
  linkId: number;
  profileId: number;
  at: number;
}

const API = process.env.NEXT_PUBLIC_BACKEND_API_URL;

/**
 * The Go backend serialises `time.Time` without a json tag, so timestamps come
 * back either RFC3339 or as "2006-01-02 15:04:05" — the space form is not
 * valid input for `Date` in every engine, hence the swap.
 */
function parseTimestamp(value: unknown): number | null {
  if (typeof value !== "string" || value === "") return null;
  const parsed = new Date(value.replace(" ", "T"));
  const time = parsed.getTime();
  return Number.isNaN(time) ? null : time;
}

async function getJson(path: string, token: string): Promise<unknown> {
  const response = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return readJson(response);
}

/** Every view event across all of the user's pages, all time. */
export async function fetchProfileViewEvents(
  userId: number,
  token: string
): Promise<ViewEvent[]> {
  const data = (await getJson(`/api/views/${userId}`, token)) as {
    profile_views?: unknown;
  } | null;

  // `profile_views` is null rather than [] when no page has been viewed yet.
  const raw = asArray<{ ProfileID?: number; Timestamp?: string }>(
    data?.profile_views
  );

  return raw.flatMap((event) => {
    const at = parseTimestamp(event.Timestamp);
    if (at === null || !event.ProfileID) return [];
    return [{ profileId: event.ProfileID, at }];
  });
}

/**
 * Click events over the last `days` days.
 *
 * Ask for twice the window you intend to display — a period-over-period delta
 * needs the preceding period too.
 */
export async function fetchLinkClickEvents(
  userId: number,
  token: string,
  days: number
): Promise<ClickEvent[]> {
  const data = await getJson(
    `/api/links/linkclick/${userId}?days=${Math.ceil(days)}`,
    token
  );

  // This endpoint returns a bare array, null when there are no clicks.
  const raw = asArray<{
    LinkID?: number;
    ProfileID?: number;
    Timestamp?: string;
  }>(data);

  return raw.flatMap((event) => {
    const at = parseTimestamp(event.Timestamp);
    if (at === null) return [];
    return [
      {
        linkId: event.LinkID ?? 0,
        profileId: event.ProfileID ?? 0,
        at,
      },
    ];
  });
}
