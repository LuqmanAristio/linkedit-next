import { TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  /**
   * Percent change against the previous period of equal length. Pass null when
   * there is no baseline — a rise from zero is not "+100%", and rendering it
   * that way overstates a page's first week.
   */
  delta?: number | null;
  /** Names the comparison, e.g. "vs previous 30 days". */
  deltaLabel?: string;
  /** Fallback line when there is no delta to show. */
  hint?: string;
  className?: string;
}

function formatDelta(delta: number) {
  const rounded = Math.abs(delta) >= 10 ? Math.round(delta) : Number(delta.toFixed(1));
  return `${rounded > 0 ? "+" : ""}${rounded}%`;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  delta,
  deltaLabel,
  hint,
  className,
}: StatCardProps) {
  const hasDelta = typeof delta === "number" && Number.isFinite(delta);
  const rising = hasDelta && delta > 0;
  const falling = hasDelta && delta < 0;

  return (
    <div
      className={cn(
        "bg-card flex flex-col justify-between rounded-xl border p-5 shadow-xs",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-muted-foreground text-sm font-medium">{label}</p>
        <span className="bg-accent text-accent-foreground flex size-8 shrink-0 items-center justify-center rounded-lg">
          <Icon className="size-4" />
        </span>
      </div>

      <p className="mt-3 text-3xl font-bold tabular-nums">
        {typeof value === "number" ? value.toLocaleString() : value}
      </p>

      {hasDelta ? (
        <div className="mt-1.5 flex items-center gap-1.5 text-xs">
          <span
            className={cn(
              "flex items-center gap-1 font-medium tabular-nums",
              rising && "text-success",
              falling && "text-destructive",
              !rising && !falling && "text-muted-foreground"
            )}
          >
            {rising && <TrendingUp className="size-3.5" />}
            {falling && <TrendingDown className="size-3.5" />}
            {formatDelta(delta)}
          </span>
          {deltaLabel && (
            <span className="text-muted-foreground truncate">{deltaLabel}</span>
          )}
        </div>
      ) : (
        hint && <p className="text-muted-foreground mt-1.5 text-xs">{hint}</p>
      )}
    </div>
  );
}
