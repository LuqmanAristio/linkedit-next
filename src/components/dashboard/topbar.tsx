"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/theme/themeToggle";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

function labelFor(segment: string) {
  return segment.replaceAll("-", " ");
}

export function Topbar() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <header className="bg-background sticky top-0 z-40 flex h-12 shrink-0 items-center gap-2 border-b px-3 sm:px-4">
      <SidebarTrigger className="text-muted-foreground hover:text-foreground -ml-1 size-7" />

      {/*
        Every page already carries an <h1> naming the screen, so this is a
        quiet path rather than a second heading: lowercase, slash-separated,
        sized to sit under the page title rather than compete with it.

        At the root there is no path to trace — a lone "dashboard" crumb links
        nowhere and just restates the heading below it — so the trail only
        appears once there is somewhere to go back to.
      */}
      <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
        <ol
          className={cn(
            "flex items-center text-[13px] lowercase",
            segments.length < 2 && "hidden"
          )}
        >
          {segments.map((segment, index) => {
            const href = "/" + segments.slice(0, index + 1).join("/");
            const isLast = index === segments.length - 1;

            return (
              <li
                key={href}
                className={cn(
                  "flex min-w-0 items-center",
                  // Ancestors are dropped on narrow screens, where the last
                  // segment is the only one worth the space. The separator
                  // lives inside the item so it disappears with it.
                  !isLast && "hidden sm:flex"
                )}
              >
                {isLast ? (
                  <span
                    aria-current="page"
                    className="text-foreground truncate font-medium"
                  >
                    {labelFor(segment)}
                  </span>
                ) : (
                  <>
                    <Link
                      href={href}
                      className="text-muted-foreground hover:text-foreground truncate transition-colors"
                    >
                      {labelFor(segment)}
                    </Link>
                    <span
                      aria-hidden
                      className="text-muted-foreground/40 px-1.5 select-none"
                    >
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <ThemeToggle className="text-muted-foreground hover:text-foreground size-7" />
    </header>
  );
}
