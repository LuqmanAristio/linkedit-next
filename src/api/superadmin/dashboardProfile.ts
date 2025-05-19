export async function fetchActiveProfiles(
  token: string
): Promise<{ active_profiles_count: number }> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/activeprofiles`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch count active profiles");
    }

    const data = await response.json();
    // console.log(data);
    return data;
  } catch (error) {
    console.error("Fetch count active profiles error:", error);
    throw error;
  }
}
