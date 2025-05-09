export async function slugAvailability(
  slug: string
): Promise<boolean> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/check/${slug}`,
      {
        method: "GET",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch links");
    }
    const data = await response.json();
    return data.available;
  } catch (error) {
    console.error("Fetch user error:", error);
    throw error;
  }
}
