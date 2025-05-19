import { ChartConfig } from "@/components/ui/chart";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";

export const chartConfig = {
  count: {
    label: "Views",
    color: "#2563eb",
  },
} satisfies ChartConfig;

export interface FormattedDataItem {
  month: string;
  [key: string]: string | number; 
};
export interface ChartData {
  month: string;
  count: number;
}
export interface ChartDataByProfile {
  profileId: number;
  data: ChartData[];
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

    const data = await response.json();
    const views: { ProfileID: number; Timestamp: string }[] =
      data.profile_views;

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
