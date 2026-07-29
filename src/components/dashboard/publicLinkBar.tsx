"use client";

import { Check, Copy, Share2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ShareDialog } from "@/components/profile/shareDialog";
import { Button } from "@/components/ui/button";
import { displayProfileUrl, publicProfileUrl } from "@/lib/publicUrl";
import { cn } from "@/lib/utils";

interface PublicLinkBarProps {
  slug: string;
  className?: string;
}

/**
 * Copy and share the public page, from the top of the dashboard.
 *
 * This is the single most repeated thing a link-in-bio user does, and it used
 * to live three clicks deep — Overview, My pages, find the card, copy. The
 * Overview's primary action was a "Manage pages" button that only navigated.
 */
export function PublicLinkBar({ slug, className }: PublicLinkBarProps) {
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicProfileUrl(slug));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy the link");
    }
  };

  return (
    <>
      {/* min-w-0 so the handle truncates on a phone instead of pushing the
          Share button off the row. */}
      <div className={cn("flex min-w-0 max-w-full items-center gap-2", className)}>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy the link to ${displayProfileUrl(slug)}`}
          className="bg-card hover:bg-accent flex min-w-0 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-left shadow-xs transition-colors"
        >
          <span className="truncate font-mono text-xs">
            {displayProfileUrl(slug)}
          </span>
          {copied ? (
            <Check className="text-success size-3.5 shrink-0" />
          ) : (
            <Copy className="size-3.5 shrink-0 opacity-60" />
          )}
        </button>

        <Button variant="outline" onClick={() => setSharing(true)}>
          <Share2 className="size-4" />
          Share
        </Button>
      </div>

      <ShareDialog slug={slug} open={sharing} onOpenChange={setSharing} />
    </>
  );
}
