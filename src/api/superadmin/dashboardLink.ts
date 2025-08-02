type TimeRange = "day" | "week" | "month";

type GrowthEntry = {
  total: number;
} & (
  | { day: string; week?: never; month?: never }
  | { week: string; day?: never; month?: never }
  | { month: string; day?: never; week?: never }
);

type GrowthData = {
  range: TimeRange;
  result: GrowthEntry[];
};

// frontend/api/superadmin/dashboardLink.ts
export async function fetchActiveLinks(
  token: string
): Promise<{ active_links_count: number }> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/activelinks`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch count active links");
    }

    const data = await response.json();
    return data; // data = { active_links_count: number }
  } catch (error) {
    console.error("Fetch count active error:", error);
    throw error;
  }
}

export async function fetchInactiveLinks(
  token: string
): Promise<{ inactive_links_count: number }> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/inactivelinks`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch count inactive links");
    }

    const data = await response.json();
    return data; // data = { inactive_links_count: number }
  } catch (error) {
    console.error("Fetch count inactive link error:", error);
    throw error;
  }
}

export async function fetchProfileGrowth(
  token: string,
  range: "day" | "week" | "month" = "day"
): Promise<GrowthData | null> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/profilegrowth?range=${range}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch profile growth data");
    }

    const data = await response.json();
    console.log("Profile Growth Data:", data);
    return data;
  } catch (error) {
    console.error("Fetch profile growth error:", error);
    throw error;
  }
}

export async function fetchUserGrowth(
  token: string,
  range: "day" | "week" | "month" = "day"
): Promise<GrowthData | null> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/usergrowth?range=${range}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch user growth data");
    }

    const data = await response.json();
    console.log("User Growth Data:", data);
    return data;
  } catch (error) {
    console.error("Fetch user growth error:", error);
    throw error;
  }
}
