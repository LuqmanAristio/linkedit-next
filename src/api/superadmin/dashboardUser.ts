export async function fetchActiveUsers(
  token: string
): Promise<{ active_users_count: number }> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/activeusers`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch count active users");
    }

    const data = await response.json();
    // console.log(data);
    return data;
  } catch (error) {
    console.error("Fetch count active users error:", error);
    throw error;
  }
}

export async function fetchInactiveUsers(
  token: string
): Promise<{ inactive_users_count: number }> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/inactiveusers`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch count inactive users");
    }

    const data = await response.json();
    // console.log(data);
    return data;
  } catch (error) {
    console.error("Fetch count inactive users error:", error);
    throw error;
  }
}
