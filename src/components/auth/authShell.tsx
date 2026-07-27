import { Quote } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { HeroPreview } from "@/components/landing/heroPreview";
import { ThemeToggle } from "@/components/theme/themeToggle";

const appName = process.env.NEXT_PUBLIC_NAME || "Linkedit";

interface AuthShellProps {
  title: string;
  description?: ReactNode;
  children: ReactNode;
  /** Rendered under the card, e.g. "Already registered? Sign in". */
  footer?: ReactNode;
}

/**
 * Shared two-pane frame for every auth screen: form on the left, a real
 * rendered sample page on the right.
 */
export function AuthShell({
  title,
  description,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg">
              {appName.charAt(0).toUpperCase()}
            </span>
            <span className="capitalize">{appName}</span>
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">
            <h1 className="text-2xl font-bold">{title}</h1>
            {description && (
              <p className="text-muted-foreground mt-1.5 text-sm">
                {description}
              </p>
            )}

            <div className="mt-8">{children}</div>

            {footer && (
              <div className="text-muted-foreground mt-6 text-center text-sm">
                {footer}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Decorative panel — hidden on small screens where space is precious. */}
      <div className="bg-muted/50 relative hidden flex-col items-center justify-center gap-8 overflow-hidden border-l px-10 lg:flex">
        <div
          className="pointer-events-none absolute -top-32 -right-24 size-[34rem] rounded-full opacity-25 blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--brand), transparent 65%)",
          }}
          aria-hidden
        />

        <HeroPreview />

        <figure className="max-w-sm text-center">
          <Quote className="text-muted-foreground mx-auto size-5" />
          <blockquote className="mt-3 text-sm leading-relaxed">
            One page, every link, and finally some idea of what people actually
            click.
          </blockquote>
        </figure>
      </div>
    </div>
  );
}
