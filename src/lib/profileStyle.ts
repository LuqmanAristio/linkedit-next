import type { CSSProperties } from "react";

import type { Link, LinkStyle, ProfileStyle } from "@/api/admin/getProfileBySlug";

const API_BASE = process.env.NEXT_PUBLIC_BACKEND_API_URL ?? "";

export const FALLBACK_AVATAR = "/images/profil.jpeg";

/**
 * The Go API returns upload paths relative to its own root
 * (e.g. `uploads/profile/abc.png`). Turn one into something <Image /> can load.
 */
export function mediaUrl(path?: string | null): string | null {
  if (!path) return null;
  // Absolute URLs, data URLs and local object URLs (upload previews) pass through.
  if (/^(https?:)?\/\//.test(path) || /^(data|blob):/.test(path)) return path;
  return `${API_BASE}/${path.replace(/^\/+/, "")}`;
}

export function avatarUrl(path?: string | null): string {
  return mediaUrl(path) ?? FALLBACK_AVATAR;
}

/** Which of the three mutually exclusive background modes a profile is using. */
export type BackgroundKind = "image" | "gradient" | "color";

export function backgroundKind(style?: Partial<ProfileStyle>): BackgroundKind {
  if (style?.backgroundImage) return "image";
  if (style?.backgroundGradient) return "gradient";
  return "color";
}

/**
 * Inline styles for the page/preview surface. Image wins over gradient wins
 * over solid colour, matching what the backend expects to receive.
 */
export function surfaceStyle(style?: Partial<ProfileStyle>): CSSProperties {
  const kind = backgroundKind(style);

  if (kind === "image") {
    return {
      backgroundImage: `url(${mediaUrl(style?.backgroundImage)})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
  }

  if (kind === "gradient") {
    return { backgroundImage: style?.backgroundGradient };
  }

  return { backgroundColor: style?.backgroundColor || "#ffffff" };
}

/**
 * Photo backgrounds have unpredictable luminance, so text over them gets a
 * scrim and a light default. Solid colours are measured instead.
 */
export function prefersLightText(style?: Partial<ProfileStyle>): boolean {
  const kind = backgroundKind(style);
  if (kind === "image") return true;
  if (kind === "gradient") {
    const stops = extractHexes(style?.backgroundGradient ?? "");
    if (!stops.length) return false;
    const avg =
      stops.reduce((sum, hex) => sum + luminance(hex), 0) / stops.length;
    return avg < 0.5;
  }
  return luminance(style?.backgroundColor ?? "#ffffff") < 0.5;
}

/** Text styling for the slug / title / bio pills. */
export function textPillStyle(
  color?: string,
  backgroundColor?: string,
  lightFallback = false
): CSSProperties {
  return {
    color: color || (lightFallback ? "#ffffff" : "#111111"),
    ...(backgroundColor ? { backgroundColor } : null),
    ...(lightFallback && !backgroundColor
      ? { textShadow: "0 1px 12px rgba(0,0,0,0.45)" }
      : null),
  };
}

/** Fill + text colour for a link button, with a sensible readable default. */
export function linkButtonStyle(linkStyle?: Partial<LinkStyle>): CSSProperties {
  const background = linkStyle?.background_color || "#ffffff";
  const text = linkStyle?.text_color || readableTextOn(background);

  return {
    backgroundColor: background,
    color: text,
    ...(linkStyle?.font ? { fontFamily: linkStyle.font } : null),
  };
}

/** Black or white, whichever reads better on `hex`. */
export function readableTextOn(hex: string): "#111111" | "#ffffff" {
  return luminance(hex) > 0.55 ? "#111111" : "#ffffff";
}

export function isLinkActive(link: Pick<Link, "is_active">): boolean {
  return Boolean(link.is_active);
}

/** Display order: explicit `Order` first, then title as a stable tiebreak. */
export function sortLinks<T extends Pick<Link, "Order" | "Title">>(
  links: readonly T[]
): T[] {
  return [...links].sort(
    (a, b) => a.Order - b.Order || a.Title.localeCompare(b.Title)
  );
}

export function activeLinks(links: readonly Link[]): Link[] {
  return sortLinks(links.filter(isLinkActive));
}

/** WCAG relative luminance, 0 (black) to 1 (white). Unparseable input reads as white. */
function luminance(color: string): number {
  const rgb = parseHex(color);
  if (!rgb) return 1;

  const [r, g, b] = rgb.map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function parseHex(color: string): [number, number, number] | null {
  const hex = color.trim().replace(/^#/, "");

  if (hex.length === 3) {
    return [
      parseInt(hex[0] + hex[0], 16),
      parseInt(hex[1] + hex[1], 16),
      parseInt(hex[2] + hex[2], 16),
    ];
  }

  if (hex.length === 6 || hex.length === 8) {
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ];
  }

  return null;
}

function extractHexes(value: string): string[] {
  return value.match(/#(?:[0-9a-f]{3}|[0-9a-f]{6})\b/gi) ?? [];
}
