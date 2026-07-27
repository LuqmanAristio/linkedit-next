// frontend/api/superadmin/dashboardLink.ts
import { fetchCount } from "./fetchCount";

export function fetchActiveLinks(
  token: string
): Promise<{ active_links_count: number }> {
  return fetchCount(
    "activelinks",
    token,
    "active_links_count",
    "Failed to fetch count active links"
  );
}

export function fetchInactiveLinks(
  token: string
): Promise<{ inactive_links_count: number }> {
  return fetchCount(
    "inactivelinks",
    token,
    "inactive_links_count",
    "Failed to fetch count inactive links"
  );
}

export function fetchTotalLinkClicked(
  token: string
): Promise<{ total: number }> {
  return fetchCount(
    "totalclickedlink",
    token,
    "total",
    "Failed to fetch total clicked links"
  );
}
