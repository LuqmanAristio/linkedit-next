"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { displayProfileUrl } from "@/lib/publicUrl";

export function ClaimHandle() {
  const [handle, setHandle] = useState("");
  const router = useRouter();
  const inputId = useId();

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    // The handle is chosen for real inside the dashboard; carry it along so the
    // user doesn't have to retype it after signing up.
    const query = handle ? `?handle=${encodeURIComponent(handle)}` : "";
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
        <div className="border-input bg-card focus-within:border-ring focus-within:ring-ring/40 flex min-w-0 flex-1 items-center rounded-xl border px-3 shadow-sm transition-shadow focus-within:ring-[3px]">
          <span className="text-muted-foreground shrink-0 font-mono text-sm select-none">
            {displayProfileUrl("")}
          </span>
          <input
            id={inputId}
            value={handle}
            onChange={(event) =>
              setHandle(event.target.value.toLowerCase().replace(/\s+/g, "-"))
            }
            placeholder="your-name"
            spellCheck={false}
            autoComplete="off"
            maxLength={30}
            className="placeholder:text-muted-foreground/70 h-11 min-w-0 flex-1 bg-transparent font-mono text-sm outline-none"
          />
        </div>

        <Button type="submit" variant="brand" size="lg" className="shrink-0">
          Claim it
          <ArrowRight className="size-4" aria-hidden />
        </Button>
      </div>
    </form>
  );
}
