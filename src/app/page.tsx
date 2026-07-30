import {
  BarChart3,
  Check,
  GripVertical,
  Palette,
  QrCode,
  Smartphone,
} from "lucide-react";
import Link from "next/link";

import { Wordmark } from "@/components/brand/wordmark";
import { BeforeAfter } from "@/components/landing/beforeAfter";
import { ClaimHandle } from "@/components/landing/claimHandle";
import { Faq } from "@/components/landing/faq";
import { HeroPreview } from "@/components/landing/heroPreview";
import { ThemeToggle } from "@/components/theme/themeToggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const appName = process.env.NEXT_PUBLIC_NAME || "Linkedit";

const NAV = [
  { href: "#why", label: "Why" },
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

/** Set directly under the hero form — answers "what does this cost me?" */
const REASSURANCES = ["Free while in beta", "No card needed", "Ready in 2 minutes"];

const FEATURES = [
  {
    icon: Palette,
    title: "Style it your way",
    body: "Solid colours, gradients or your own photo — plus per-button colours. No theme lock-in.",
  },
  {
    icon: GripVertical,
    title: "Drag to reorder",
    body: "Grab a link and drop it where you want. The new order saves itself instantly.",
  },
  {
    icon: BarChart3,
    title: "Know what works",
    body: "Page views by month and link clicks by day, so you can see what your audience actually taps.",
  },
  {
    icon: Smartphone,
    title: "Live preview",
    body: "A phone-sized preview sits beside the editor and updates as you type. No guessing.",
  },
  {
    icon: QrCode,
    title: "Share anywhere",
    body: "Copy your link, open the native share sheet, or download a QR code for print.",
  },
  {
    icon: Check,
    title: "As many pages as you like",
    body: "One account, separate pages with their own handle — for each project or persona.",
  },
];

const STEPS = [
  {
    title: "Claim your handle",
    body: "Pick the name that goes after the slash. It's yours as soon as it's free.",
  },
  {
    title: "Add your links",
    body: "Title, URL and an optional icon. Reorder them by dragging, hide any without deleting.",
  },
  {
    title: "Share the one link",
    body: "Drop it in every bio you have and watch the views and clicks come in.",
  },
];

/**
 * A short label above each section heading. Cheap orientation for someone
 * scrolling fast — they can tell where they are without reading the h2.
 */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-brand text-xs font-semibold tracking-[0.14em] uppercase">
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-background/85 sticky top-0 z-40 border-b backdrop-blur-md">
        <nav className="mx-auto flex h-14 w-full max-w-6xl items-center px-5">
          {/* The wordmark is the mark — same lowercase treatment as the
              app sidebar, so the two surfaces read as one product. */}
          <Link
            href="/"
            className="-ml-2 rounded-md px-2 py-2"
            aria-label={`${appName} home`}
          >
            <Wordmark className="text-base" />
          </Link>

          {/* Sentence case at 14px: the previous 11px uppercase with wide
              tracking read as decoration rather than as links you could use. */}
          <div className="text-muted-foreground mx-auto hidden items-center gap-1 text-sm md:flex">
            {NAV.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="hover:text-foreground hover:bg-muted rounded-md px-3 py-2 transition-colors"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <ThemeToggle className="text-muted-foreground hover:text-foreground size-9" />

            <Link
              href="/auth/login"
              className="text-muted-foreground hover:text-foreground hidden rounded-md px-3 py-2 text-sm transition-colors sm:block"
            >
              Sign in
            </Link>

            <Button variant="brand" asChild>
              <Link href="/auth/register">Get started free</Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[46rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--brand), transparent 65%)",
            }}
            aria-hidden
          />

          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
            <div className="animate-fade-up">
              <Badge variant="brand">Free while in beta</Badge>

              <h1 className="mt-5 text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
                One link for{" "}
                <span className="text-gradient-brand">everything</span> you
                make.
              </h1>

              {/* Says plainly what the product is before saying why it's good —
                  "link page" is the term people already search for. */}
              <p className="text-muted-foreground mt-5 max-w-lg text-lg leading-relaxed">
                {appName} gives you one link page for all your links. Put its
                address in every bio you have, and see exactly what your
                audience clicks.
              </p>

              <div className="mt-8">
                <ClaimHandle />

                <ul className="text-muted-foreground mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {REASSURANCES.map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <Check className="text-success size-4 shrink-0" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 lg:items-end">
              <HeroPreview />
              {/* Names the thing being shown; without it the mockup is just
                  decoration and people miss that it's the actual output. */}
              <p className="text-muted-foreground text-center text-sm lg:text-right">
                A real {appName} page. Yours can look nothing like it.
              </p>
            </div>
          </div>
        </section>

        {/* Why — the problem this removes, before any feature talk */}
        <section id="why" className="scroll-mt-14 border-t">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:py-24">
            <div className="max-w-2xl">
              <Eyebrow>The problem</Eyebrow>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Every bio gives you one link. You have more than one thing.
              </h2>
              <p className="text-muted-foreground mt-3 text-lg">
                A link page fixes that: the bio points at your page, and your
                page points at everything else.
              </p>
            </div>

            <div className="mt-12">
              <BeforeAfter />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="bg-muted/40 scroll-mt-14 border-t">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:py-24">
            <div className="max-w-2xl">
              <Eyebrow>Features</Eyebrow>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Everything you need, nothing you don&apos;t
              </h2>
              <p className="text-muted-foreground mt-3 text-lg">
                Built for people who publish a lot and want one address for all
                of it.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="bg-card rounded-xl border p-6 shadow-xs transition-shadow hover:shadow-md"
                >
                  <span className="bg-accent text-accent-foreground flex size-10 items-center justify-center rounded-lg">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-base font-semibold">{title}</h3>
                  <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-14 border-t">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:py-24">
            <div className="max-w-2xl">
              <Eyebrow>How it works</Eyebrow>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Live in three steps
              </h2>
              <p className="text-muted-foreground mt-3 text-lg">
                From nothing to a shareable page in about two minutes.
              </p>
            </div>

            <ol className="mt-12 grid gap-8 sm:grid-cols-3">
              {STEPS.map((step, index) => (
                <li key={step.title} className="relative">
                  {/* A rule between the numbers so the three read as a
                      sequence rather than three unrelated columns. */}
                  {index < STEPS.length - 1 && (
                    <span
                      className="bg-border absolute top-[1.125rem] left-11 hidden h-px w-[calc(100%-1.75rem)] sm:block"
                      aria-hidden
                    />
                  )}
                  <span className="bg-primary text-primary-foreground relative flex size-9 items-center justify-center rounded-full font-bold">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-muted/40 scroll-mt-14 border-t">
          <div className="mx-auto w-full max-w-3xl px-5 py-16 lg:py-24">
            <div>
              <Eyebrow>Questions</Eyebrow>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Before you sign up
              </h2>
            </div>

            <div className="mt-10">
              <Faq />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:py-24">
            <div className="bg-primary text-primary-foreground relative overflow-hidden rounded-2xl px-8 py-14 text-center">
              <div
                className="pointer-events-none absolute -right-20 -bottom-24 size-80 rounded-full opacity-30 blur-3xl"
                style={{ background: "oklch(0.75 0.2 340)" }}
                aria-hidden
              />
              <h2 className="text-3xl font-bold sm:text-4xl">
                Your handle is probably still free
              </h2>
              <p className="mx-auto mt-3 max-w-md opacity-90">
                Claim it, add your links, and paste one address everywhere from
                now on.
              </p>
              <Button size="xl" variant="secondary" className="mt-8" asChild>
                <Link href="/auth/register">Create my page — it&apos;s free</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="text-muted-foreground mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-6 text-sm">
          <p className="py-2">
            © {new Date().getFullYear()} <Wordmark />
          </p>
          {/* py-2 on each link: at text-sm these were 20px tall, well under
              the 44px a thumb needs. */}
          <div className="flex flex-wrap gap-x-4">
            <a
              href="#faq"
              className="hover:text-foreground rounded-md px-2 py-2 transition-colors"
            >
              FAQ
            </a>
            <Link
              href="/auth/login"
              className="hover:text-foreground rounded-md px-2 py-2 transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/auth/register"
              className="hover:text-foreground rounded-md px-2 py-2 transition-colors"
            >
              Create an account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
