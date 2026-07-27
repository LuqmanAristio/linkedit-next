import { User } from "lucide-react";
import Image from "next/image";

import { mediaUrl } from "@/lib/profileStyle";
import { cn } from "@/lib/utils";

interface ProfileAvatarProps {
  /** Raw path from the API, an object URL, or nothing. */
  src?: string | null;
  /** Used for the initials fallback and the alt text. */
  name?: string | null;
  /** Sizing and ring come from the caller, e.g. "size-20 ring-2 ring-border". */
  className?: string;
  /** Width hint for next/image; should match the rendered size. */
  sizes?: string;
  priority?: boolean;
}

/** First letters of the first two words, e.g. "Aris Putra" -> "AP". */
function initialsOf(name?: string | null): string {
  return (name ?? "")
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/**
 * Avatar with a generated fallback.
 *
 * There is no stock "default photo" any more: a profile without a picture
 * shows its own initials, and only falls back to a glyph when there is no
 * name to draw them from. Nothing to download, nothing to license, and it
 * scales to any size without cropping.
 */
export function ProfileAvatar({
  src,
  name,
  className,
  sizes = "128px",
  priority = false,
}: ProfileAvatarProps) {
  const url = mediaUrl(src);
  const initials = initialsOf(name);

  return (
    <div
      className={cn(
        "bg-accent text-accent-foreground relative shrink-0 overflow-hidden rounded-full",
        className
      )}
    >
      {url ? (
        <Image
          src={url}
          alt={name ? `${name} avatar` : "Profile avatar"}
          fill
          sizes={sizes}
          className="object-cover"
          priority={priority}
          unoptimized
        />
      ) : initials ? (
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center leading-none font-semibold"
          // Scales with the box so one component covers size-8 through size-32.
          style={{ fontSize: "38%" }}
        >
          {initials}
        </span>
      ) : (
        <User className="absolute inset-0 m-auto size-[42%] opacity-70" />
      )}
      {!url && <span className="sr-only">{name ?? "Profile avatar"}</span>}
    </div>
  );
}
