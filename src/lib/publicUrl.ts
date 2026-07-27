const BRAND_HOST = (process.env.NEXT_PUBLIC_HOST_URL || "linkedit.id").replace(
  /^https?:\/\//,
  ""
);

/**
 * The link a visitor can actually open. Uses the current origin so it works on
 * localhost and previews, not just the production domain.
 */
export function publicProfileUrl(slug: string): string {
  const origin =
    typeof window === "undefined" ? `https://${BRAND_HOST}` : window.location.origin;
  return `${origin}/${slug}`;
}

/** The short, branded form shown in the UI — no protocol noise. */
export function displayProfileUrl(slug: string): string {
  return `${BRAND_HOST}/${slug}`;
}
