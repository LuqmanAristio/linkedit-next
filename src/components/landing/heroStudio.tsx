"use client";

import { useMemo, useState, type ReactNode } from "react";

import { ClaimHandle } from "./claimHandle";
import { HeroPreview } from "./heroPreview";
import { buildHeroProfile, HERO_THEMES } from "./heroThemes";
import { cn } from "@/lib/utils";

/**
 * The hero, as one instrument.
 *
 * The handle field and the theme swatches both write into the same state, and
 * the phone renders it. A visitor has effectively used the editor before they
 * have an account — which is the entire argument this page is making.
 *
 * The headline copy is passed in from the page so the marketing words stay in
 * the server component; this file owns behaviour only.
 */
export function HeroStudio({ children }: { children: ReactNode }) {
  const [handle, setHandle] = useState("");
  const [themeIndex, setThemeIndex] = useState(0);

  const theme = HERO_THEMES[themeIndex];
  const profile = useMemo(
    () => buildHeroProfile(handle, theme),
    [handle, theme],
  );

  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-[1fr_auto] lg:gap-16 lg:py-20">
      {/* `min-w-0` on both tracks: without it the column takes the widest
          child's min-content — the phone frame and the swatch row are both
          unshrinkable — and the hero overflows its own gutters on a phone. */}
      <div className="min-w-0">
        {children}

        <div className="mt-8">
          <ClaimHandle value={handle} onChange={setHandle} />
          <p className="text-muted-foreground mt-3 text-xs">
            Free while it&apos;s in beta. No card, and you can change your
            handle whenever you like.
          </p>
        </div>

        {/* The swatches are the same rounded geometry as a published link row,
            shrunk to a dot — the page's motif at its smallest size. */}
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
          <span className="text-muted-foreground text-[11px] tracking-[0.16em] uppercase">
            Try a look
          </span>

          {/* Swatches and the current theme name wrap as one unit, so the name
              never orphans onto a line of its own on a narrow screen. */}
          <div className="flex items-center gap-3.5">
            <div className="flex items-center gap-2.5">
              {HERO_THEMES.map((option, index) => {
                const selected = index === themeIndex;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setThemeIndex(index)}
                    aria-pressed={selected}
                    title={option.name}
                    className={cn(
                      "ring-offset-background relative size-8 cursor-pointer rounded-full shadow-sm transition-all duration-300",
                      "hover:-translate-y-0.5 hover:shadow-md",
                      "focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
                      selected
                        ? "ring-foreground scale-110 ring-2 ring-offset-2"
                        : "ring-border ring-1",
                    )}
                    style={{ background: option.swatch }}
                  >
                    <span className="sr-only">{option.name} theme</span>
                  </button>
                );
              })}
            </div>

            <span
              aria-live="polite"
              className="text-foreground text-xs font-medium"
            >
              {theme.name}
            </span>
          </div>
        </div>
      </div>

      <div className="flex min-w-0 justify-center lg:justify-end">
        <HeroPreview profile={profile} themeKey={theme.id} />
      </div>
    </div>
  );
}
