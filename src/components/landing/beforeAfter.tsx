import { ArrowDown, ArrowRight, Check, X } from "lucide-react";

import { Wordmark } from "@/components/brand/wordmark";
import { displayProfileUrl } from "@/lib/publicUrl";

/**
 * The problem-to-solution panel.
 *
 * A link-in-bio product only makes sense once you've felt the constraint it
 * removes — one bio, one link slot, five places you actually want to send
 * people. Naming that constraint before listing features is what makes the
 * rest of the page legible, so this sits directly under the hero.
 */

const DESTINATIONS = [
  "Newsletter",
  "Online shop",
  "Coaching calls",
  "Latest video",
  "Podcast",
];

/** The one link that "wins" the bio slot when you have no link page. */
const LONE_LINK = "youtube.com/@avaruns";

function PanelLabel({
  tone,
  children,
}: {
  tone: "before" | "after";
  children: React.ReactNode;
}) {
  return (
    <span
      className={
        tone === "before"
          ? "text-muted-foreground text-xs font-semibold tracking-[0.14em] uppercase"
          : "text-accent-foreground text-xs font-semibold tracking-[0.14em] uppercase"
      }
    >
      {children}
    </span>
  );
}

/** The "link in bio" field both panels share, so the difference is the content. */
function BioField({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <p className="text-muted-foreground text-xs">
        Link in bio &mdash; you only get one
      </p>
      <div className="bg-background mt-1.5 truncate rounded-lg border px-3 py-2.5 font-mono text-sm">
        {children}
      </div>
    </div>
  );
}

export function BeforeAfter() {
  return (
    <div className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-2">
      {/* Before — the bio slot is already spent, everything else is stranded. */}
      <div className="bg-card rounded-2xl border p-6">
        <PanelLabel tone="before">Without a link page</PanelLabel>

        <BioField>
          <span className="text-muted-foreground">{LONE_LINK}</span>
        </BioField>

        <p className="text-muted-foreground mt-6 text-xs">
          So these never get seen:
        </p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {DESTINATIONS.map((item) => (
            <li
              key={item}
              className="text-muted-foreground flex items-center gap-1.5 rounded-full border border-dashed px-2.5 py-1 text-xs"
            >
              <X className="size-3 shrink-0" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* The arrow turns two cards into one sentence. Rotates with the layout. */}
      <div
        className="text-muted-foreground flex items-center justify-center md:px-2"
        aria-hidden
      >
        <span className="bg-background flex size-9 items-center justify-center rounded-full border">
          <ArrowDown className="size-4 md:hidden" />
          <ArrowRight className="hidden size-4 md:block" />
        </span>
      </div>

      {/* After — same single slot, but now it opens onto everything. */}
      {/* Ringed so the eye lands here first. /40 rather than /25 because the
          lighter tint disappeared against the dark-mode card. */}
      <div className="bg-card ring-brand/40 rounded-2xl border p-6 ring-2">
        <PanelLabel tone="after">
          With <Wordmark />
        </PanelLabel>

        <BioField>{displayProfileUrl("avaruns")}</BioField>

        <p className="text-muted-foreground mt-6 text-xs">
          One tap away, all of it:
        </p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {DESTINATIONS.map((item) => (
            <li
              key={item}
              className="bg-accent text-accent-foreground flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
            >
              <Check className="size-3 shrink-0" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
