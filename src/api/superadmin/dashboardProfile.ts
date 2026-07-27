import { fetchCount } from "./fetchCount";

export function fetchActiveProfiles(
  token: string
): Promise<{ active_profiles_count: number }> {
  return fetchCount(
    "activeprofiles",
    token,
    "active_profiles_count",
    "Failed to fetch count active profiles"
  );
}
