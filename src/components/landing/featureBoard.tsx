"use client";

import { Copy, GripVertical, Share2 } from "lucide-react";

import { Reveal } from "./reveal";
import { displayProfileUrl } from "@/lib/publicUrl";
import { cn } from "@/lib/utils";

/**
 * The feature board.
 *
 * Every cell shows the thing rather than describing it: the reorder cell
 * actually reorders, the analytics cell actually draws, the QR cell holds a
 * real generated code. Cell sizes vary so the grid has a reading order instead
 * of six interchangeable boxes.
 */

function Cell({
  title,
  body,
  demo,
  className,
  delay = 0,
  /** A cell spanning the full grid reads better with the demo alongside the
      copy than stacked over a wide band of empty card. */
  split = false,
}: {
  title: string;
  body: string;
  demo: React.ReactNode;
  className?: string;
  delay?: number;
  split?: boolean;
}) {
  return (
    <Reveal className={className} delay={delay}>
      <div
        className={cn(
          "pill-tile pill-tile-lift bg-card group h-full overflow-hidden",
          split
            ? "flex flex-col-reverse items-center gap-6 p-6 sm:flex-row sm:justify-between sm:gap-10 sm:p-8"
            : "flex flex-col",
        )}
      >
        <div
          className={
            split
              ? "max-w-sm text-center sm:text-left"
              : "order-2 px-6 pt-1 pb-6"
          }
        >
          <h3 className="font-semibold">{title}</h3>
          <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
            {body}
          </p>
        </div>

        <div
          className={
            split
              ? "flex shrink-0 justify-center"
              : "order-1 flex min-h-[9.5rem] flex-1 items-center justify-center overflow-hidden p-5"
          }
        >
          {demo}
        </div>
      </div>
    </Reveal>
  );
}

/** A miniature of a published link row — the motif at demo scale. */
function MiniRow({
  children,
  className,
  style,
}: {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={cn(
        "flex h-11 items-center gap-2 rounded-xl px-3 text-[0.8125rem] font-semibold shadow-sm",
        className,
      )}
      style={style}
    >
      {children}
    </div>
  );
}

const ROW_HEIGHT = 52; // 44px row + 8px gap

function ReorderDemo() {
  const rows = ["Latest drop", "Newsletter", "Work with me"];
  // On hover the last row travels to the top and the other two step down —
  // the same move a visitor makes with the drag handle in the editor.
  const shifts = [ROW_HEIGHT, ROW_HEIGHT, -ROW_HEIGHT * 2];

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      {rows.map((row, index) => (
        <MiniRow
          key={row}
          className={cn(
            "bg-background ring-1 ring-inset ring-black/[0.06] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] dark:ring-white/10",
            "group-hover:[transform:translateY(var(--shift))]",
            index === 2 &&
              "group-hover:ring-brand/50 group-hover:shadow-md group-hover:ring-2",
          )}
          style={{ ["--shift" as string]: `${shifts[index]}px` }}
        >
          <span className="translate-x-0 opacity-40 transition-opacity duration-300 group-hover:opacity-100">
            <GripVertical className="size-4" />
          </span>
          <span className="truncate">{row}</span>
        </MiniRow>
      ))}
    </div>
  );
}

const BARS = [38, 54, 32, 71, 88, 61, 46];
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

function ClicksDemo() {
  const peak = Math.max(...BARS);

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      {/* The bars are direct flex children of a fixed-height row so their
          percentage heights have something definite to resolve against. */}
      <div className="flex h-24 items-end gap-1.5">
        {BARS.map((value, index) => (
          <div
            key={index}
            className={cn(
              "bar-grow min-w-0 flex-1 rounded-t-md",
              value === peak
                ? "bg-gradient-brand"
                : "bg-foreground/15 group-hover:bg-foreground/25 transition-colors duration-300",
            )}
            style={{
              height: `${value}%`,
              transitionDelay: `${index * 0.05}s`,
            }}
          />
        ))}
      </div>
      <div className="text-muted-foreground flex gap-1.5 text-[10px]">
        {DAYS.map((day, index) => (
          <span key={index} className="flex-1 text-center">
            {day}
          </span>
        ))}
      </div>
    </div>
  );
}

// Both the rest and hover colours have to hold their own against a light and
// a dark card, so every one of them is a mid-tone.
const PALETTE = [
  { rest: "#7c3aed", hover: "#0d9488" },
  { rest: "#ec4899", hover: "#f59e0b" },
  { rest: "#2563eb", hover: "#be123c" },
];

function StyleDemo() {
  return (
    <div className="flex w-full max-w-[13rem] flex-col gap-2">
      {PALETTE.map((pair, index) => (
        <MiniRow
          key={pair.rest}
          className="relative overflow-hidden text-white"
          style={{
            backgroundColor: pair.rest,
            transitionDelay: `${index * 0.06}s`,
          }}
        >
          {/* The second colour sits on top and fades in, so the swap reads as
              a repaint rather than a flicker between two elements. */}
          <span
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              backgroundColor: pair.hover,
              transitionDelay: `${index * 0.06}s`,
            }}
            aria-hidden
          />
          <span className="relative z-10 size-4 rounded-full bg-white/30" />
          <span className="relative z-10 h-2 flex-1 rounded-full bg-white/30" />
        </MiniRow>
      ))}
    </div>
  );
}

function PreviewDemo() {
  return (
    <div className="flex w-full max-w-[13rem] items-stretch gap-3">
      <div className="bg-muted/60 flex flex-1 flex-col justify-center gap-2 rounded-xl p-3">
        <span className="text-muted-foreground text-[10px] tracking-[0.14em] uppercase">
          Title
        </span>
        <span className="bg-background flex h-7 items-center rounded-md px-2 font-mono text-[11px] shadow-xs">
          Newsletter
          <span className="bg-foreground animate-caret ml-px inline-block h-3.5 w-px" />
        </span>
      </div>

      {/* A phone bezel at thumbnail scale, holding the same string. */}
      <div className="h-[7.5rem] w-[4.25rem] shrink-0 rounded-2xl border-4 border-neutral-900 bg-white p-1.5 shadow-md dark:border-neutral-700">
        <div className="bg-brand/15 mx-auto size-5 rounded-full" />
        <div className="bg-foreground/15 mx-auto mt-1.5 h-1.5 w-8 rounded-full" />
        <div className="bg-brand mt-2.5 flex h-5 items-center justify-center rounded-md text-[7px] font-bold text-white">
          Newsletter
        </div>
        <div className="bg-foreground/10 mt-1 h-5 rounded-md" />
      </div>
    </div>
  );
}

function ShareDemo({ qrSvg }: { qrSvg: string }) {
  return (
    <div className="flex w-full max-w-[13rem] flex-col items-center gap-3">
      <div
        className="size-20 rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-black/[0.06] transition-transform duration-500 group-hover:scale-105 [&_svg]:size-full"
        dangerouslySetInnerHTML={{ __html: qrSvg }}
        aria-label="QR code for a Linkedit page"
        role="img"
      />
      <div className="flex w-full items-center gap-1.5">
        <span className="bg-muted text-muted-foreground flex h-8 min-w-0 flex-1 items-center rounded-lg px-2.5 font-mono text-[11px]">
          <span className="truncate">{displayProfileUrl("you")}</span>
        </span>
        <span className="bg-foreground text-background flex size-8 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110">
          <Copy className="size-3.5" />
        </span>
        <span className="bg-foreground/10 text-foreground flex size-8 items-center justify-center rounded-lg">
          <Share2 className="size-3.5" />
        </span>
      </div>
    </div>
  );
}

const PAGES = [
  { label: "@studio", tint: "linear-gradient(150deg,#2e1065,#7c3aed)" },
  { label: "@side-project", tint: "linear-gradient(150deg,#042f2e,#0d9488)" },
  { label: "@the-band", tint: "linear-gradient(150deg,#431407,#ea580c)" },
];

function PagesDemo() {
  return (
    <div className="flex items-end justify-center gap-6 sm:gap-7">
      {PAGES.map((page, index) => (
        <div
          key={page.label}
          className="flex flex-col items-center gap-2.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [transform:var(--rest)] group-hover:[transform:var(--fan)]"
          style={
            {
              // At rest the three pages lean into one another; on hover they
              // fan apart, which is the whole claim in a single gesture. The
              // offsets stay small enough that the handles never collide.
              "--rest": `translateX(${(index - 1) * -8}px) rotate(${(index - 1) * 4}deg)`,
              "--fan": `translateX(${(index - 1) * 12}px) rotate(${(index - 1) * -4}deg) translateY(${index === 1 ? -8 : 0}px)`,
            } as React.CSSProperties
          }
        >
          <div
            className="h-28 w-20 rounded-xl p-2.5 shadow-lg ring-1 ring-black/10"
            style={{ backgroundImage: page.tint }}
          >
            <div className="mx-auto size-5 rounded-full bg-white/40" />
            <div className="mx-auto mt-2 h-1 w-9 rounded-full bg-white/40" />
            <div className="mt-2.5 h-3.5 rounded bg-white/85" />
            <div className="mt-1.5 h-3.5 rounded bg-white/25" />
            <div className="mt-1.5 h-3.5 rounded bg-white/25" />
          </div>
          <span className="text-muted-foreground font-mono text-[10px] whitespace-nowrap">
            {page.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function FeatureBoard({ qrSvg }: { qrSvg: string }) {
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      <Cell
        className="lg:col-span-3"
        title="Drag to reorder"
        body="Grab a link and drop it where you want. The new order saves itself instantly."
        demo={<ReorderDemo />}
      />
      <Cell
        className="lg:col-span-3"
        delay={0.06}
        title="Know what works"
        body="Page views by month and link clicks by day, so you can see what your audience actually taps."
        demo={<ClicksDemo />}
      />
      <Cell
        className="lg:col-span-2"
        title="Style it your way"
        body="Solid colours, gradients or your own photo — plus per-button colours. No theme lock-in."
        demo={<StyleDemo />}
      />
      <Cell
        className="lg:col-span-2"
        delay={0.06}
        title="Live preview"
        body="A phone-sized preview sits beside the editor and updates as you type. No guessing."
        demo={<PreviewDemo />}
      />
      <Cell
        className="lg:col-span-2"
        delay={0.12}
        title="Share anywhere"
        body="Copy your link, open the native share sheet, or download a QR code for print."
        demo={<ShareDemo qrSvg={qrSvg} />}
      />
      <Cell
        className="lg:col-span-6"
        split
        title="As many pages as you like"
        body="One account, separate pages with their own handle — for each project or persona."
        demo={<PagesDemo />}
      />
    </div>
  );
}
