import { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface CardDashboardProps {
  children?: ReactNode;
  className?: string;
  title?: ReactNode;
  description?: ReactNode;
  /** Rendered on the right of the header row, e.g. a button or filter. */
  action?: ReactNode;
}

/** The standard panel used across the dashboard pages. */
export function CardDashboard({
  children,
  className,
  title,
  description,
  action,
}: CardDashboardProps) {
  return (
    <section
      className={cn(
        "bg-card flex flex-col rounded-xl border p-5 shadow-xs sm:p-6",
        className
      )}
    >
      {(title || action) && (
        <header className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {title && <h2 className="text-base font-semibold">{title}</h2>}
            {description && (
              <p className="text-muted-foreground mt-0.5 text-xs">
                {description}
              </p>
            )}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
