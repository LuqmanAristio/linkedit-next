"use client";

import { Globe } from "lucide-react";
import { useState } from "react";

import { ClaimHandle } from "@/components/landing/claimHandle";
import { HeroPreview } from "@/components/landing/heroPreview";
import { displayProfileUrl } from "@/lib/publicUrl";

/**
 * The hero holds the handle state because both halves need it: the form checks
 * it against the real availability endpoint, and the preview renders it on the
 * sample page. Typing is the demo — nothing here is a picture of the product.
 */

/** Set under the form — answers "what does this cost me?" without a badge. */
const TERMS = ["Free while in beta", "No card", "Live in 2 minutes"];

export function Hero({ appName }: { appName: string }) {
  const [handle, setHandle] = useState("");

  return (
    <section className="relative overflow-hidden">
      {/* Kept low and to the side. A large centred glow behind the headline
          is the first thing that makes a page look generated. */}
      <div
        className="pointer-events-none absolute -top-40 -right-32 -z-10 size-[22rem] rounded-full opacity-[0.13] blur-3xl sm:-top-56 sm:-right-40 sm:size-[34rem]"
        style={{ background: "var(--brand)" }}
        aria-hidden
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-12 sm:gap-14 sm:py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 lg:py-24">
        <div className="animate-fade-up">
          {/* Leads with the cost of not having the product, in the words
              someone would use themselves. */}
          <h1 className="text-[2rem] leading-[1.15] font-bold sm:text-4xl sm:leading-[1.1] lg:text-5xl">
            Stop rewriting the link in your bio.
          </h1>

          <p className="text-muted-foreground mt-4 max-w-xl leading-relaxed sm:mt-5 sm:text-lg">
            {appName} gives you one link page that holds all of them. Change it
            once and every bio you have already posted is up to date — and you
            can see which links people actually tap.
          </p>

          <div className="mt-7 sm:mt-8">
            {/* The terms hold the form's status line until the handle has
                something to report, so nothing below the button moves. */}
            <ClaimHandle
              value={handle}
              onChange={setHandle}
              hint={
                <span className="text-muted-foreground">
                  {TERMS.map((term, index) => (
                    <span key={term}>
                      {term}
                      {index < TERMS.length - 1 && (
                        <span className="text-border mx-2" aria-hidden>
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </span>
              }
            />
          </div>
        </div>

        {/* Narrower on phones: at full size the mockup was most of a screen
            and the caption under it fell far below the fold. */}
        <div className="mx-auto flex w-[260px] flex-col items-center gap-3 sm:w-[300px]">
          {/* The address bar carries the same handle as the form, so the
              abstract field on the left becomes a page with an address. */}
          <div className="bg-card text-muted-foreground flex w-full items-center gap-2 rounded-full border px-3.5 py-2 shadow-sm">
            <Globe className="size-3.5 shrink-0" aria-hidden />
            <span className="truncate font-mono text-xs">
              {displayProfileUrl("")}
              <span className={handle ? "text-foreground" : undefined}>
                {handle || "your-name"}
              </span>
            </span>
          </div>

          <HeroPreview slug={handle || undefined} />

          {/* Names what's being shown; without it the mockup is decoration and
              people miss that it's the product's own renderer. */}
          <p className="text-muted-foreground text-center text-[0.8125rem] sm:text-sm">
            The same renderer your visitors get. Colours, buttons and content
            are all yours to change.
          </p>
        </div>
      </div>
    </section>
  );
}
