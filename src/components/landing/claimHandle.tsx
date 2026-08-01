"use client";

import { ArrowRight, Check, LoaderCircle, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";

import { slugAvailability } from "@/api/admin/slugAvailability";
import { Button } from "@/components/ui/button";
import { displayProfileUrl } from "@/lib/publicUrl";

/** The rule the dashboard enforces, so the answer here can't contradict it. */
const SLUG_PATTERN = /^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])?$/;

/** "unknown" is the check failing — never a reason to block someone. */
type Status =
  | "empty"
  | "invalid"
  | "checking"
  | "available"
  | "taken"
  | "unknown";

export function ClaimHandle({
  value,
  onChange,
  hint,
}: {
  value: string;
  onChange: (handle: string) => void;
  /** Shown on the status line while there's nothing to report about the handle. */
  hint?: React.ReactNode;
}) {
  const [status, setStatus] = useState<Status>("empty");
  const router = useRouter();
  const inputId = useId();

  /**
   * The handle is checked against the real endpoint the dashboard uses, so the
   * first thing the page does is answer a question the visitor actually has.
   * A claim we can't back up ("your handle is probably free") is worth less
   * than the live answer, and it costs one debounced GET.
   */
  useEffect(() => {
    if (value === "") {
      setStatus("empty");
      return;
    }
    if (!SLUG_PATTERN.test(value)) {
      setStatus("invalid");
      return;
    }

    setStatus("checking");
    const timer = setTimeout(() => {
      slugAvailability(value)
        .then((free) => setStatus(free ? "available" : "taken"))
        // A failed lookup must not cost a signup — sign-up checks again anyway.
        .catch(() => setStatus("unknown"));
    }, 400);

    return () => clearTimeout(timer);
  }, [value]);

  const blocked = status === "taken" || status === "invalid";

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (blocked) return;
    // The handle is chosen for real inside the dashboard; carry it along so the
    // user doesn't have to retype it after signing up.
    const query = value ? `?handle=${encodeURIComponent(value)}` : "";
    router.push(`/auth/register${query}`);
  };

  return (
    <form onSubmit={submit} className="w-full max-w-md">
      {/* A real label, not just a placeholder: the field is the page's main
          action, and "your-name" alone never says what it's for. */}
      <label htmlFor={inputId} className="text-sm font-medium">
        Pick your handle
      </label>

      {/* Stacks on small screens — prefix, field and button in one 375px row
          left the input too narrow to read what you'd typed. */}
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <div
          data-taken={status === "taken" || undefined}
          className="border-input bg-card focus-within:border-ring focus-within:ring-ring/40 data-[taken]:border-destructive/70 flex min-w-0 flex-1 items-center gap-1 rounded-xl border px-3 shadow-sm transition-shadow focus-within:ring-[3px]"
        >
          {/* Matches the input's size exactly — a smaller prefix beside a 16px
              field read as two different fields sharing one box. */}
          <span className="text-muted-foreground shrink-0 font-mono text-base select-none sm:text-sm">
            {displayProfileUrl("")}
          </span>
          <input
            id={inputId}
            value={value}
            onChange={(event) =>
              onChange(event.target.value.toLowerCase().replace(/\s+/g, "-"))
            }
            placeholder="your-name"
            spellCheck={false}
            autoComplete="off"
            // A handle is never capitalised or autocorrected, and the mobile
            // keyboard shouldn't suggest otherwise.
            autoCapitalize="none"
            autoCorrect="off"
            enterKeyHint="go"
            maxLength={30}
            // size=1 kills the 20-character intrinsic width an input carries by
            // default. Without it the field's min-content is ~355px, wider than
            // a 360px phone, and flex-1 never gets to shrink it.
            size={1}
            aria-describedby={`${inputId}-status`}
            // 16px on phones is not a style choice: iOS Safari zooms the whole
            // viewport when you focus anything smaller, and the page never
            // zooms back out.
            className="placeholder:text-muted-foreground/70 h-11 min-w-0 flex-1 bg-transparent font-mono text-base outline-none sm:text-sm"
          />
          <StatusIcon status={status} />
        </div>

        <Button
          type="submit"
          variant="brand"
          size="lg"
          disabled={blocked}
          className="shrink-0"
        >
          Claim it
          <ArrowRight className="size-4" aria-hidden />
        </Button>
      </div>

      {/* One line, always present: it carries the reassurances until there is
          something to say about the handle, then the answer. Reserving a blank
          line instead left a hole under the button, and dropping the line
          shoved the page around on every keystroke. */}
      <div
        id={`${inputId}-status`}
        aria-live="polite"
        className="mt-2.5 min-h-5 text-sm"
      >
        {statusMessage(status, value) ?? hint}
      </div>
    </form>
  );
}

function StatusIcon({ status }: { status: Status }) {
  if (status === "checking") {
    return (
      <LoaderCircle
        className="text-muted-foreground size-4 shrink-0 animate-spin"
        aria-hidden
      />
    );
  }
  if (status === "available") {
    return <Check className="text-success size-4 shrink-0" aria-hidden />;
  }
  if (status === "taken") {
    return <X className="text-destructive size-4 shrink-0" aria-hidden />;
  }
  return null;
}

/** Null when there's nothing to report, so the caller can fall back to a hint. */
function statusMessage(status: Status, handle: string): React.ReactNode {
  switch (status) {
    case "checking":
      return <span className="text-muted-foreground">Checking…</span>;
    case "available":
      return (
        <span className="text-success font-medium">
          {displayProfileUrl(handle)} is free — it&apos;s yours.
        </span>
      );
    case "taken":
      return (
        <span className="text-destructive">
          Someone has that one. Try another spelling.
        </span>
      );
    case "invalid":
      return (
        <span className="text-muted-foreground">
          Letters, numbers and hyphens only.
        </span>
      );
    // Every message stays short enough to hold one line at 360px — the line
    // sits above the rest of the form and must not reflow it as you type.
    case "unknown":
      return (
        <span className="text-muted-foreground">
          Couldn&apos;t check — we&apos;ll confirm at sign-up.
        </span>
      );
    default:
      return null;
  }
}
