"use client";

import { Check, CircleAlert, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface SaveStatusProps {
  status: "idle" | "saving" | "saved" | "error";
  /** True while there are edits the next autosave pass has not written yet. */
  dirty: boolean;
  error?: string | null;
  onRetry: () => void;
}

/**
 * Replaces the old Save button.
 *
 * With autosave the useful question is no longer "did I press save" but "is my
 * work safe right now", so this reports exactly one of: pending, writing,
 * written, or failed with a way out.
 */
export function SaveStatus({
  status,
  dirty,
  error,
  onRetry,
}: SaveStatusProps) {
  if (status === "error") {
    return (
      <span className="text-destructive flex shrink-0 items-center gap-1.5 text-xs">
        <CircleAlert className="size-3.5" />
        <span className="hidden sm:inline">{error ?? "Not saved"}</span>
        <Button
          variant="ghost"
          size="sm"
          className="text-destructive hover:text-destructive h-6 px-1.5"
          onClick={onRetry}
        >
          <RefreshCw className="size-3" />
          Retry
        </Button>
      </span>
    );
  }

  if (status === "saving" || dirty) {
    return (
      <span className="text-muted-foreground flex shrink-0 items-center gap-1.5 text-xs">
        <span
          aria-hidden
          className="bg-muted-foreground/60 size-1.5 animate-pulse rounded-full"
        />
        Saving…
      </span>
    );
  }

  if (status === "saved") {
    return (
      <span className="text-muted-foreground animate-fade-in flex shrink-0 items-center gap-1.5 text-xs">
        <Check className="text-success size-3.5" />
        Saved
      </span>
    );
  }

  return null;
}
