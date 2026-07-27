import { asArray, readJson } from "@/lib/safe";
import type { User } from "@/types/admin";

import { fetchCount } from "./fetchCount";

export function fetchActiveUsers(
  token: string
): Promise<{ active_users_count: number }> {
  return fetchCount(
    "activeusers",
    token,
    "active_users_count",
    "Failed to fetch count active users"
  );
}

export function fetchInactiveUsers(
  token: string
): Promise<{ inactive_users_count: number }> {
  return fetchCount(
    "inactiveusers",
    token,
    "inactive_users_count",
    "Failed to fetch count inactive users"
  );
}

export async function fetchAllUsers(token: string): Promise<User[]> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/admin/dashboard/allUsers`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch all users");
    }

    const data = (await readJson(response)) as { users?: unknown } | null;

    // `users` is null rather than [] on an empty result, which is not an error.
    return asArray<User>(data?.users);
  } catch (error) {
    console.error("Fetch all users error:", error);
    throw error;
  }
}
