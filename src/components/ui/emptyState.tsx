import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description?: ReactNode;
  icon?: LucideIcon;
  action?: ReactNode;
  /** "sm" fits inside a card; "default" fills a page. */
  size?: "sm" | "default";
  className?: string;
}

/**
 * The "nothing here yet" panel.
 *
 * Every screen had grown its own version — different corner radius, padding
 * and type scale, and one that was just a bare centred paragraph. This is the
 * single shape they all use now.
 */
export function EmptyState({
  title,
  description,
  icon: Icon,
  action,
  size = "default",
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-xl border border-dashed px-6 text-center",
        size === "sm" ? "py-10" : "py-16",
        className
      )}
    >
      {Icon && (
        <div className="bg-accent text-accent-foreground flex size-12 items-center justify-center rounded-2xl">
          <Icon className="size-5" />
        </div>
      )}

      <p
        className={cn(
          "font-semibold",
          Icon && "mt-4",
          size === "sm" ? "text-sm" : "text-lg"
        )}
      >
        {title}
      </p>

      {description && (
        <p className="text-muted-foreground mt-1 max-w-sm text-sm">
          {description}
        </p>
      )}

      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
