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
import { ClaimHandle } from "@/components/landing/claimHandle";
import { HeroPreview } from "@/components/landing/heroPreview";
import { ThemeToggle } from "@/components/theme/themeToggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const appName = process.env.NEXT_PUBLIC_NAME || "Linkedit";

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

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-background sticky top-0 z-40 border-b">
        <nav className="mx-auto flex h-14 w-full max-w-6xl items-center px-5">
          {/* The wordmark is the mark — same lowercase treatment as the
              app sidebar, so the two surfaces read as one product. */}
          <Link href="/">
            <Wordmark className="text-base" />
          </Link>

          {/* Section links and sign-in share one micro-label voice, which
              leaves a single solid button as the only call to action. */}
          <div className="ml-auto flex items-center gap-1">
            <div className="text-muted-foreground hidden items-center gap-6 pr-5 text-[11px] tracking-[0.16em] uppercase md:flex">
              <a href="#features" className="hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#how" className="hover:text-foreground transition-colors">
                How it works
              </a>
            </div>

            <ThemeToggle className="text-muted-foreground hover:text-foreground size-7" />

            <Link
              href="/auth/login"
              className="text-muted-foreground hover:text-foreground px-3 text-[11px] tracking-[0.16em] uppercase transition-colors"
            >
              Sign in
            </Link>

            <Button variant="brand" size="sm" asChild>
              <Link href="/auth/register">Get started</Link>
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

              <p className="text-muted-foreground mt-5 max-w-lg text-lg leading-relaxed">
                {appName} turns your scattered links into one page that actually
                looks like you — and tells you what your audience clicks.
              </p>

              <div className="mt-8">
                <ClaimHandle />
                <p className="text-muted-foreground mt-2.5 text-xs">
                  No card needed. Change your handle any time.
                </p>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <HeroPreview />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:py-24">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold sm:text-4xl">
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
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-semibold">{title}</h3>
                  <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="bg-muted/40 border-t">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:py-24">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Live in three steps
            </h2>

            <ol className="mt-12 grid gap-8 sm:grid-cols-3">
              {STEPS.map((step, index) => (
                <li key={step.title}>
                  <span className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-full font-bold">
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
                Take two minutes, claim it, and paste one link everywhere from
                now on.
              </p>
              <Button size="xl" variant="secondary" className="mt-8" asChild>
                <Link href="/auth/register">Create my page</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="text-muted-foreground mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm">
          <p className="capitalize">
            © {new Date().getFullYear()} {appName}
          </p>
          <div className="flex gap-6">
            <Link href="/auth/login" className="hover:text-foreground transition-colors">
              Sign in
            </Link>
            <Link
              href="/auth/register"
              className="hover:text-foreground transition-colors"
            >
              Create an account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
