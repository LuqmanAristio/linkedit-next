import type { ReactNode } from "react";

interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  /** Optional primary action, right-aligned and bottom-aligned to the title. */
  action?: ReactNode;
}

/**
 * Title block at the top of every dashboard and admin screen.
 *
 * Seven pages each carried their own copy of this markup, which is how the
 * heading sizes and the description spacing ended up almost — but not quite —
 * matching.
 */
export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        {description && (
          <p className="text-muted-foreground mt-1 text-sm">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
