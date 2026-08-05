"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { displayProfileUrl } from "@/lib/publicUrl";
import { cn } from "@/lib/utils";

interface ClaimHandleProps {
  value: string;
  onChange: (handle: string) => void;
  className?: string;
}

/**
 * The hero's handle field. Controlled by `HeroStudio` so every keystroke also
 * lands in the phone beside it — the field and the preview are one instrument,
 * not a form with a picture next to it.
 */
export function ClaimHandle({ value, onChange, className }: ClaimHandleProps) {
  const router = useRouter();

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    // The handle is chosen for real inside the dashboard; carry it along so the
    // user doesn't have to retype it after signing up.
    const query = value ? `?handle=${encodeURIComponent(value)}` : "";
    router.push(`/auth/register${query}`);
  };

  return (
    <form
      onSubmit={submit}
      className={cn(
        "pill-tile ring-gradient-brand bg-card relative flex w-full max-w-md items-center gap-1 p-2",
        // The brand edge is dim at rest and lights up on focus, so the field
        // reads as the page's live control without shouting at idle.
        "before:opacity-40 before:transition-opacity before:duration-300",
        "focus-within:before:opacity-100",
        "transition-shadow duration-300 focus-within:shadow-lg",
        className,
      )}
    >
      <span className="text-muted-foreground shrink-0 pl-2.5 font-mono text-sm select-none">
        {displayProfileUrl("")}
      </span>

      <input
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value
              .toLowerCase()
              .replace(/[^a-z0-9-_.]+/g, "-")
              .replace(/^-+/, ""),
          )
        }
        placeholder="your-name"
        aria-label="Choose your handle"
        spellCheck={false}
        maxLength={30}
        className="placeholder:text-muted-foreground/60 min-w-0 flex-1 bg-transparent font-mono text-sm outline-none"
      />

      <Button
        type="submit"
        variant="brand"
        size="lg"
        className="group/claim shrink-0"
      >
        Claim it
        <ArrowRight className="size-4 transition-transform duration-200 group-hover/claim:translate-x-0.5" />
      </Button>
    </form>
  );
}
