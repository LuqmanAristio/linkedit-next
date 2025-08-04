import type { MostClickData, GrowthData } from "@/types/admin";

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
    return data;
  } catch (error) {
    console.error("Fetch user growth error:", error);
    throw error;
  }
}

export async function fetchLinkGrowth(
  token: string,
  range: "day" | "week" | "month" = "day"
): Promise<GrowthData | null> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/linkgrowth?range=${range}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch link growth data");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch link growth error:", error);
    throw error;
  }
}

export async function fetchMostClickedLink(
  token: string,
  range: "day" | "week" | "month" = "day"
): Promise<MostClickData | null> {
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

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch most clicked link error:", error);
    throw error;
  }
}