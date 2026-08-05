"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Wordmark } from "@/components/brand/wordmark";
import { ThemeToggle } from "@/components/theme/themeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
];

/**
 * The landing header.
 *
 * It starts weightless over the hero and only earns its background, blur and
 * hairline once the page has scrolled — so the first viewport is the product,
 * not chrome. The gradient rule underneath tracks reading progress where the
 * browser supports scroll-driven animation, and simply stays hidden where it
 * doesn't.
 */
export function LandingHeader() {
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors duration-300",
        lifted
          ? "bg-background/75 border-b backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center px-5">
        {/* The wordmark is the mark — same lowercase treatment as the
            app sidebar, so the two surfaces read as one product. */}
        <Link href="/" className="group/mark">
          <Wordmark className="text-base" />
        </Link>

        <div className="ml-auto flex items-center gap-1.5">
          {/* Section links sit in a rail: the pill motif doing navigation. */}
          <div className="bg-muted/60 mr-1.5 hidden items-center rounded-full p-1 md:flex">
            {SECTIONS.map((section) => (
              <a
                key={section.href}
                href={section.href}
                className="text-muted-foreground hover:text-foreground hover:bg-background rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors"
              >
                {section.label}
              </a>
            ))}
          </div>

          <ThemeToggle className="text-muted-foreground hover:text-foreground size-8" />

          <Link
            href="/auth/login"
            className="text-muted-foreground hover:text-foreground hidden px-3 text-sm font-medium transition-colors sm:block"
          >
            Sign in
          </Link>

          <Button variant="brand" size="sm" asChild>
            <Link href="/auth/register">Get started</Link>
          </Button>
        </div>
      </nav>

      <div
        className="scroll-progress bg-gradient-brand absolute inset-x-0 bottom-0 h-px"
        aria-hidden
      />
    </header>
  );
}
