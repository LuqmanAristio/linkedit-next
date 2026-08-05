"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

interface RevealProps {
  children: ReactNode;
  /** `rise` lifts the block into place; `focus` resolves it out of a soft blur. */
  variant?: "rise" | "focus";
  /** Seconds of delay, for staggering siblings. Capped by the caller, not here. */
  delay?: number;
  className?: string;
}

/**
 * Reveals a block once it scrolls into view.
 *
 * The hidden state is deliberately *not* server-rendered. On mount the element
 * is measured first: anything already on screen is marked as arrived with no
 * animation at all, and only blocks still below the fold are hidden and then
 * released. So a visitor with JavaScript off — or a script that fails — reads a
 * complete page instead of a blank one, and nothing above the fold flashes.
 */
export function Reveal({
  children,
  variant = "rise",
  delay = 0,
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "pending" | "in">("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      setState("in");
      return;
    }

    // Already visible on first paint: skip the entrance rather than hiding
    // something the visitor is currently looking at.
    if (node.getBoundingClientRect().top < window.innerHeight * 0.9) {
      setState("in");
      return;
    }

    setState("pending");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("in");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const stagger: CSSProperties | undefined = delay
    ? { transitionDelay: `${delay}s` }
    : undefined;

  return (
    <div
      ref={ref}
      className={className}
      data-reveal={state === "idle" ? undefined : state}
      data-reveal-style={variant}
      style={stagger}
    >
      {/* The inner element carries the transform so the observed box never
          moves — a moving target can retrigger the observer mid-transition. */}
      <div className="h-full" style={stagger}>
        {children}
      </div>
    </div>
  );
}
