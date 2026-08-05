"use client";

import { useEffect, useRef } from "react";

import type { Profile } from "@/api/admin/getProfileBySlug";
import { PhonePreview } from "@/components/profile/phonePreview";
import { ProfileRenderer } from "@/components/profile/profileRenderer";
import { buildHeroProfile, DEFAULT_HANDLE, HERO_THEMES } from "./heroThemes";

/**
 * The hero phone.
 *
 * Inside it is a real `ProfileRenderer` fed by real `Profile` data, so the
 * marketing page can never show something the product doesn't actually
 * produce. The frame tilts toward the cursor on pointer devices: it is the one
 * place on the page that responds to where you are, which is what makes the
 * mockup read as an object rather than a screenshot.
 */
/** What the frame shows when nobody is driving it — e.g. the auth screens. */
const IDLE_PROFILE = buildHeroProfile(DEFAULT_HANDLE, HERO_THEMES[0]);

export function HeroPreview({
  profile = IDLE_PROFILE,
  themeKey = HERO_THEMES[0].id,
}: {
  profile?: Profile;
  /** Changing this restages the link rows, acknowledging a theme switch. */
  themeKey?: string;
} = {}) {
  const stage = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stageNode = stage.current;
    const tiltNode = tilt.current;
    if (!stageNode || !tiltNode) return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || still) return;

    let frame = 0;

    const apply = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = stageNode.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        // Deliberately shallow. Enough to catch the light, not enough to make
        // the link rows inside look distorted.
        tiltNode.style.setProperty("--tilt-y", `${x * 11}deg`);
        tiltNode.style.setProperty("--tilt-x", `${-y * 8}deg`);
      });
    };

    const reset = () => {
      cancelAnimationFrame(frame);
      tiltNode.style.setProperty("--tilt-y", "0deg");
      tiltNode.style.setProperty("--tilt-x", "0deg");
    };

    stageNode.addEventListener("pointermove", apply);
    stageNode.addEventListener("pointerleave", reset);

    return () => {
      cancelAnimationFrame(frame);
      stageNode.removeEventListener("pointermove", apply);
      stageNode.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    // The stage is wider than the phone so the tilt starts before the cursor
    // reaches the device itself.
    <div ref={stage} className="[perspective:1400px] px-2 py-4 sm:px-6">
      <div className="animate-float">
        {/* Each pointer frame retargets this transition rather than snapping,
            which is what smooths the tilt without a spring library. */}
        <div
          ref={tilt}
          className="transition-transform duration-300 ease-out [transform:rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))]"
        >
          <PhonePreview>
            <ProfileRenderer
              key={themeKey}
              profile={profile}
              density="compact"
              interactive={false}
            />
          </PhonePreview>
        </div>
      </div>
    </div>
  );
}
