import { ChartConfig } from "@/components/ui/chart";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { asArray, readJson } from "@/lib/safe";

export const chartConfig = {
  count: {
    label: "Views",
    color: "#2563eb",
  },
} satisfies ChartConfig;

export interface FormattedDataItem {
  month: string;
  [key: string]: string | number;
}
export interface ChartData {
  month: string;
  count: number;
}
export interface ChartDataByProfile {
  profileId: number;
  data: ChartData[];
}

export interface LinkClickData {
  day: string;
  count: number;
}

export interface LinkClickDataByProfile {
  profileId: number;
  data: LinkClickData[];
}

export async function fetchProfileViews(): Promise<ChartDataByProfile[]> {
  const token = getCookie("authToken");
  if (!token) return [];

  const decoded = decodeJWT(token);
  const userId = Number(decoded?.user_id);
  if (!userId) return [];

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/views/${userId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch views");
    }

    const data = (await readJson(response)) as {
      profile_views?: unknown;
    } | null;

    // `profile_views` is null when no page has been viewed yet.
    const views = asArray<{ ProfileID: number; Timestamp: string }>(
      data?.profile_views
    );

    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const monthIndexesAll: number[] = [];
    const grouped: Record<number, Record<string, number>> = {};

    views.forEach(({ ProfileID, Timestamp }) => {
      if (!Timestamp) return;

      const fixedTimestamp = Timestamp.replace(" ", "T");
      const date = new Date(fixedTimestamp);
      if (isNaN(date.getTime())) return;

      const monthIndex = date.getMonth();
      monthIndexesAll.push(monthIndex);
      const month = monthNames[monthIndex];

      if (!grouped[ProfileID]) {
        grouped[ProfileID] = {};
      }
      grouped[ProfileID][month] = (grouped[ProfileID][month] || 0) + 1;
    });

    const latestMonthIndex =
      monthIndexesAll.length > 0
        ? Math.max(...monthIndexesAll)
        : new Date().getMonth();

    const recentMonths: string[] = [];
    for (let i = 4; i >= 0; i--) {
      const idx = (latestMonthIndex - i + 12) % 12;
      recentMonths.push(monthNames[idx]);
    }

    const result: ChartDataByProfile[] = Object.entries(grouped).map(
      ([profileIdStr, monthCounts]) => {
        const profileId = Number(profileIdStr);
        const data = recentMonths.map((month) => ({
          month,
          count: monthCounts[month] || 0,
        }));
        return {
          profileId,
          data,
        };
      }
    );

    if (result.length === 0) {
      return [];
    }

    return result;
  } catch (error) {
    console.error("Fetch user error:", error);
    throw error;
  }
}

export async function fetchLast7DaysLinkClicksByUser(): Promise<
  LinkClickData[]
> {
  const token = getCookie("authToken");
  if (!token) return [];

  const decoded = decodeJWT(token);
  const userId = Number(decoded?.user_id);
  if (!userId) return [];

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/links/linkclick/7days/${userId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch last 7 days link clicks");
    }

    // This endpoint returns a bare array, which is null when there are no clicks.
    const data = asArray<{ Timestamp?: string }>(await readJson(response));

    const today = new Date();
    const past7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today);
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().split("T")[0];
    });

    const grouped: Record<string, number> = {};
    data.forEach(({ Timestamp }) => {
      if (!Timestamp) return;

      const date = new Date(Timestamp.replace(" ", "T"));
      // toISOString() throws on an unparseable timestamp, so skip those rows.
      if (Number.isNaN(date.getTime())) return;

      const dateStr = date.toISOString().split("T")[0];
      grouped[dateStr] = (grouped[dateStr] || 0) + 1;
    });

    return past7Days.map((day) => ({
      day,
      count: grouped[day] || 0,
    }));
  } catch (error) {
    console.error("Fetch error:", error);
    return [];
  }
}
