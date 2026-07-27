"use client";

import Image from "next/image";
import type { ReactNode } from "react";

import type { Profile } from "@/api/admin/getProfileBySlug";
import {
  activeLinks,
  avatarUrl,
  backgroundKind,
  prefersLightText,
  surfaceStyle,
  textPillStyle,
} from "@/lib/profileStyle";
import { cn } from "@/lib/utils";

import { LinkButton } from "./linkButton";

interface ProfileRendererProps {
  profile: Profile;
  density?: "comfortable" | "compact";
  interactive?: boolean;
  onLinkClick?: (linkId: number) => void;
  /** Rendered under the links — share bar on the public page, nothing in preview. */
  footer?: ReactNode;
  className?: string;
}

/**
 * The single source of truth for how a bio page looks. The public route and the
 * editor's live preview both render this so they can never drift apart.
 */
export function ProfileRenderer({
  profile,
  density = "comfortable",
  interactive = true,
  onLinkClick,
  footer,
  className,
}: ProfileRendererProps) {
  const compact = density === "compact";
  const light = prefersLightText(profile.style);
  const links = activeLinks(profile.links);
  const hasPhotoBackground = backgroundKind(profile.style) === "image";

  return (
    <div
      className={cn("relative isolate min-h-full w-full", className)}
      style={surfaceStyle(profile.style)}
    >
      {/* Photo backgrounds get a scrim so any text colour stays legible. */}
      {hasPhotoBackground && (
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/20 to-black/45"
          aria-hidden
        />
      )}

      <div
        className={cn(
          "mx-auto flex w-full flex-col items-center",
          compact ? "max-w-full px-4 pt-10 pb-8" : "max-w-lg px-5 pt-14 pb-16"
        )}
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-full ring-4 shadow-xl",
            light ? "ring-white/40" : "ring-black/10",
            compact ? "size-20" : "size-32"
          )}
        >
          <Image
            src={avatarUrl(profile.avatar)}
            alt={profile.title ? `${profile.title} avatar` : "Profile avatar"}
            fill
            sizes="128px"
            className="object-cover"
            priority={!compact}
            unoptimized
          />
        </div>

        <p
          style={textPillStyle(
            profile.style.slugColor,
            profile.style.slugBackgroundColor,
            light
          )}
          className={cn(
            "mt-4 w-fit rounded-full px-3 py-0.5 font-semibold tracking-tight",
            compact ? "text-xs" : "text-sm"
          )}
        >
          @{profile.slug}
        </p>

        {profile.title && (
          <h1
            style={textPillStyle(
              profile.style.titleColor,
              profile.style.titleBackgroundColor,
              light
            )}
            className={cn(
              "mt-3 w-fit rounded-xl px-3 py-1 text-center font-bold",
              compact ? "text-lg" : "text-2xl"
            )}
          >
            {profile.title}
          </h1>
        )}

        {profile.bio && (
          <p
            style={textPillStyle(
              profile.style.bioColor,
              profile.style.bioBackgroundColor,
              light
            )}
            className={cn(
              "mt-2 w-fit max-w-md rounded-xl px-3 py-1 text-center leading-relaxed",
              compact ? "text-[0.8125rem]" : "text-base"
            )}
          >
            {profile.bio}
          </p>
        )}

        {links.length > 0 ? (
          <div
            className={cn(
              "animate-stagger mt-8 flex w-full flex-col",
              compact ? "gap-2" : "gap-3"
            )}
          >
            {links.map((link) => (
              <LinkButton
                key={link.id}
                link={link}
                density={density}
                interactive={interactive}
                onActivate={
                  onLinkClick ? () => onLinkClick(link.id) : undefined
                }
              />
            ))}
          </div>
        ) : (
          <p
            className={cn(
              "mt-10 rounded-xl border border-dashed px-4 py-6 text-center text-sm",
              light
                ? "border-white/40 text-white/80"
                : "border-black/15 text-black/50"
            )}
          >
            No links published yet.
          </p>
        )}

        {footer}
      </div>
    </div>
  );
}
