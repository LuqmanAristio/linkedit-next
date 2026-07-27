import { readJson } from "@/lib/safe";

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
    const data = (await readJson(response)) as { available?: boolean } | null;
    return Boolean(data?.available);
  } catch (error) {
    console.error("Slug availability error:", error);
    throw error;
  }
}
