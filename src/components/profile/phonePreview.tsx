"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Device shell for the editor preview. The screen scrolls on its own so a long
 * link list never stretches the surrounding editor layout.
 */
export function PhonePreview({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto h-[620px] w-[300px] rounded-[2.75rem] border-[10px] border-neutral-900 bg-neutral-900 shadow-xl",
        "dark:border-neutral-700 dark:bg-neutral-700",
        className
      )}
    >
      {/* Notch */}
      <div className="absolute top-2 left-1/2 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-neutral-900 dark:bg-neutral-700" />

      <div className="scrollbar-none h-full w-full overflow-y-auto overscroll-contain rounded-[2rem] bg-white">
        {children}
      </div>
    </div>
  );
}
