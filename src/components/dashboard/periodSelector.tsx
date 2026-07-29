"use client";

import { cn } from "@/lib/utils";

export const PERIODS = [7, 30, 90] as const;
export type Period = (typeof PERIODS)[number];

interface PeriodSelectorProps {
  value: Period;
  onChange: (value: Period) => void;
  className?: string;
}

/**
 * The reporting window for the Analytics screen.
 *
 * Three options, so a segmented control rather than a dropdown — every choice
 * stays visible and switching costs one click instead of two.
 */
export function PeriodSelector({
  value,
  onChange,
  className,
}: PeriodSelectorProps) {
  return (
    <div
      role="group"
      aria-label="Reporting period"
      className={cn(
        "bg-muted/60 inline-flex items-center gap-0.5 rounded-lg p-0.5",
        className
      )}
    >
      {PERIODS.map((period) => {
        const active = period === value;

        return (
          <button
            key={period}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(period)}
            className={cn(
              "cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              active
                ? "bg-card text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {period}d
          </button>
        );
      })}
    </div>
  );
}
