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
  token: string
): Promise<{ inactive_links_count: number }> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/profilegrowth?range=month`,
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
    console.error("Fetch count inactive link error:", error);
    throw error;
  }
}