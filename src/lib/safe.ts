/**
 * Guards for data coming off the API.
 *
 * The Go backend marshals a nil slice as JSON `null`, not `[]`, so any list
 * endpoint returns `null` whenever the result set is empty (a user with no
 * links, a profile with no views). Narrowing here keeps that shape from
 * reaching components, where it surfaces as `Cannot read properties of null`.
 */

export function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

export function asNumber(value: unknown): number {
  const parsed = typeof value === "string" ? Number(value) : value;
  return typeof parsed === "number" && Number.isFinite(parsed) ? parsed : 0;
}

export function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/** Parses a JSON response, returning `null` instead of throwing on an empty or malformed body. */
export async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}
