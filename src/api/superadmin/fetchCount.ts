import { asNumber, readJson } from "@/lib/safe";

/**
 * Shared reader for the `/admin/dashboard/*` count endpoints.
 *
 * Each returns a single-key object, so the count is coerced to a number here
 * and callers never read a property off a null body.
 */
export async function fetchCount<K extends string>(
  endpoint: string,
  token: string,
  key: K,
  errorMessage: string
): Promise<Record<K, number>> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/${endpoint}`,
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

    const data = (await readJson(response)) as Record<string, unknown> | null;

    return { [key]: asNumber(data?.[key]) } as Record<K, number>;
  } catch (error) {
    console.error(`${errorMessage}:`, error);
    throw error;
  }
}
