"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import type { Link as LinkType } from "@/api/admin/getProfileBySlug";
import { cn } from "@/lib/utils";
import { linkButtonStyle, mediaUrl } from "@/lib/profileStyle";

interface LinkButtonProps {
  link: LinkType;
  /** Compact drops the row height so the phone preview stays believable. */
  density?: "comfortable" | "compact";
  /** Preview mode renders the same markup but swallows navigation. */
  interactive?: boolean;
  onActivate?: () => void;
  className?: string;
}

export function LinkButton({
  link,
  density = "comfortable",
  interactive = true,
  onActivate,
  className,
}: LinkButtonProps) {
  const icon = mediaUrl(link.icon);
  const compact = density === "compact";

  const content = (
    <>
      {icon ? (
        <span
          className={cn(
            "relative shrink-0 overflow-hidden rounded-full ring-1 ring-black/10",
            compact ? "size-8" : "size-11"
          )}
        >
          <Image
            src={icon}
            alt=""
            fill
            sizes="44px"
            className="object-cover"
            unoptimized
          />
        </span>
      ) : (
        <span className={cn("shrink-0", compact ? "size-8" : "size-11")} />
      )}

      <span
        className={cn(
          "min-w-0 flex-1 truncate text-center font-semibold",
          compact ? "text-[0.8125rem]" : "text-base"
        )}
      >
        {link.Title || link.URL}
      </span>

      <ArrowUpRight
        className={cn(
          "shrink-0 opacity-0 transition-opacity duration-200 group-hover/link:opacity-60",
          compact ? "size-4" : "size-5"
        )}
        aria-hidden
      />
    </>
  );

  const shared = cn(
    "group/link flex w-full items-center gap-3 rounded-2xl px-3 shadow-md ring-1 ring-black/5",
    "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0",
    compact ? "h-12" : "h-16",
    className
  );

  if (!interactive) {
    return (
      <div className={shared} style={linkButtonStyle(link.linkStyle)}>
        {content}
      </div>
    );
  }

  return (
    <a
      href={link.URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onActivate}
      className={cn(shared, "cursor-pointer")}
      style={linkButtonStyle(link.linkStyle)}
    >
      {content}
    </a>
  );
}
