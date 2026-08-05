"use client";

import { useEffect, useRef, useState } from "react";

import { displayProfileUrl } from "@/lib/publicUrl";
import { cn } from "@/lib/utils";

// Two rows of the same length, drifting against each other. Handles rather
// than logos, because the handle *is* the product.
const ROW_ONE = [
  "ava-runs",
  "studio-kolektif",
  "mira.builds",
  "late-night-radio",
  "dapur-nusantara",
  "theo-writes",
  "kedai-kopi-sore",
  "nadia-designs",
];

const ROW_TWO = [
  "pixel-and-clay",
  "rio-on-tour",
  "hanna-teaches",
  "arus-podcast",
  "wildflower-farm",
  "budi-codes",
  "north-swim-club",
  "sena-makes",
];

/** Every fourth pill is painted, so the ribbon has rhythm instead of texture. */
function Pill({ handle, index }: { handle: string; index: number }) {
  const painted = index % 4 === 1;

  return (
    <span
      className={cn(
        // Spacing lives on the pill, not as a flex gap: each copy of the row
        // then measures exactly the same width, so the -50% keyframe is seamless.
        "mr-3 flex h-11 shrink-0 items-center rounded-full px-5 font-mono text-sm whitespace-nowrap",
        painted
          ? "bg-gradient-brand text-white shadow-sm"
          : "bg-card text-muted-foreground shadow-xs ring-1 ring-inset ring-black/[0.07] dark:ring-white/10",
      )}
    >
      {displayProfileUrl(handle)}
    </span>
  );
}

function Row({
  handles,
  reverse,
  running,
}: {
  handles: string[];
  reverse?: boolean;
  running: boolean;
}) {
  return (
    <div
      className={cn(
        "flex w-max",
        reverse ? "animate-marquee-reverse" : "animate-marquee",
        "hover:[animation-play-state:paused]",
      )}
      style={{ animationPlayState: running ? undefined : "paused" }}
    >
      {/* Rendered twice: the keyframe travels exactly one copy's width, so the
          seam lands where the sequence restarts. */}
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
          {handles.map((handle, index) => (
            <Pill key={handle} handle={handle} index={index} />
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * A drifting band of handles between the hero and the feature grid.
 *
 * It exists to make the motif read as a *system* — one pill was a form field,
 * many pills are a product — and it holds still whenever it is off screen or
 * the visitor has asked for less motion.
 */
export function HandleRibbon() {
  const ref = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") {
      setRunning(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) =>
      setRunning(entry.isIntersecting),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="marquee-mask flex flex-col gap-3 overflow-hidden py-2"
    >
      <Row handles={ROW_ONE} running={running} />
      <Row handles={ROW_TWO} running={running} reverse />
    </div>
  );
}
