import { asArray, readJson } from "@/lib/safe";
import type { MostClickData, GrowthData, TimeRange } from "@/types/admin";

/**
 * The growth endpoints return `{ range, result }` with `result` null whenever
 * the window is empty, so it is narrowed before consumers map over it.
 */
async function fetchGrowth(
  endpoint: string,
  token: string,
  range: TimeRange,
  errorMessage: string
): Promise<GrowthData> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/${endpoint}?range=${range}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(errorMessage);
    }

    const data = (await readJson(response)) as Partial<GrowthData> | null;

    return {
      range: data?.range ?? range,
      result: asArray<GrowthData["result"][number]>(data?.result),
    };
  } catch (error) {
    console.error(`${errorMessage}:`, error);
    throw error;
  }
}

export function fetchProfileGrowth(
  token: string,
  range: TimeRange = "day"
): Promise<GrowthData> {
  return fetchGrowth(
    "profilegrowth",
    token,
    range,
    "Failed to fetch profile growth data"
  );
}

export function fetchUserGrowth(
  token: string,
  range: TimeRange = "day"
): Promise<GrowthData> {
  return fetchGrowth(
    "usergrowth",
    token,
    range,
    "Failed to fetch user growth data"
  );
}

export function fetchLinkGrowth(
  token: string,
  range: TimeRange = "day"
): Promise<GrowthData> {
  return fetchGrowth(
    "linkgrowth",
    token,
    range,
    "Failed to fetch link growth data"
  );
}

export async function fetchMostClickedLink(
  token: string,
  range: TimeRange = "day"
): Promise<MostClickData> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/mostclickedlink?range=${range}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch most clicked link data");
    }

    const data = (await readJson(response)) as Partial<MostClickData> | null;

    // `data` is null when nothing was clicked in the window.
    return {
      range: data?.range ?? range,
      data: asArray<MostClickData["data"][number]>(data?.data),
    };
  } catch (error) {
    console.error("Fetch most clicked link error:", error);
    throw error;
  }
}
