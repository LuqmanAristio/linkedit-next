"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { displayProfileUrl } from "@/lib/publicUrl";

export function ClaimHandle() {
  const [handle, setHandle] = useState("");
  const router = useRouter();

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    // The handle is chosen for real inside the dashboard; carry it along so the
    // user doesn't have to retype it after signing up.
    const query = handle ? `?handle=${encodeURIComponent(handle)}` : "";
    router.push(`/auth/register${query}`);
  };

  return (
    <form
      onSubmit={submit}
      className="border-input bg-card focus-within:border-ring focus-within:ring-ring/40 flex w-full max-w-md items-center gap-2 rounded-xl border p-1.5 shadow-sm transition-shadow focus-within:ring-[3px]"
    >
      <span className="text-muted-foreground shrink-0 pl-2.5 font-mono text-sm">
        {displayProfileUrl("")}
      </span>
      <input
        value={handle}
        onChange={(event) =>
          setHandle(event.target.value.toLowerCase().replace(/\s+/g, "-"))
        }
        placeholder="your-name"
        aria-label="Choose your handle"
        spellCheck={false}
        maxLength={30}
        className="placeholder:text-muted-foreground/70 min-w-0 flex-1 bg-transparent font-mono text-sm outline-none"
      />
      <Button type="submit" variant="brand" className="shrink-0">
        Claim it
        <ArrowRight className="size-4" />
      </Button>
    </form>
  );
}
