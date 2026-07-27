import type { Link } from "@/api/admin/getProfileBySlug";

import { handleEditLink } from "./editLink";

/**
 * Persist a new link order.
 *
 * The API has no bulk endpoint and `PUT /api/links/:id` replaces every field,
 * so each moved link is resent in full. Links whose position did not change are
 * skipped to keep the request count down.
 */
export async function reorderLinks(
  links: readonly Link[],
  orderedIds: readonly number[]
): Promise<void> {
  const byId = new Map(links.map((link) => [link.id, link]));

  const writes = orderedIds.flatMap((id, index) => {
    const link = byId.get(id);
    const nextOrder = index + 1;
    if (!link || link.Order === nextOrder) return [];

    const formData = new FormData();
    formData.set("Title", link.Title);
    formData.set("URL", link.URL);
    formData.set("Order", String(nextOrder));
    formData.set("IsActive", link.is_active ? "true" : "false");

    return [handleEditLink(link.id, formData)];
  });

  await Promise.all(writes);
}
