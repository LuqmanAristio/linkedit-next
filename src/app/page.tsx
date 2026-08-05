import Link from "next/link";
import QRCode from "qrcode";

import { Wordmark } from "@/components/brand/wordmark";
import { FeatureBoard } from "@/components/landing/featureBoard";
import { HandleRibbon } from "@/components/landing/handleRibbon";
import { HeroStudio } from "@/components/landing/heroStudio";
import { LandingHeader } from "@/components/landing/landingHeader";
import { Reveal } from "@/components/landing/reveal";
import { Button } from "@/components/ui/button";

const appName = process.env.NEXT_PUBLIC_NAME || "Linkedit";
const brandHost = (process.env.NEXT_PUBLIC_HOST_URL || "linkedit.id").replace(
  /^https?:\/\//,
  "",
);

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
 * A real QR for the real domain, generated at build time. The share feature
 * ships an actual code, so the page that advertises it shows an actual code.
 */
async function brandQr(): Promise<string> {
  return QRCode.toString(`https://${brandHost}`, {
    type: "svg",
    margin: 0,
    color: { dark: "#1c1917", light: "#00000000" },
  });
}

export default async function Home() {
  const qrSvg = await brandQr();

  return (
    <div className="flex min-h-dvh flex-col">
      <LandingHeader />

      <main className="flex-1">
        {/* Hero ---------------------------------------------------------- */}
        <section className="relative overflow-hidden">
          {/* Two light sources rather than one centred blob, so the composition
              leans toward the phone instead of sitting symmetrically. */}
          <div
            className="pointer-events-none absolute -top-56 left-1/4 -z-10 size-[42rem] rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--brand), transparent 65%)",
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -top-32 right-0 -z-10 size-[34rem] rounded-full opacity-20 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, oklch(0.7 0.19 350), transparent 68%)",
            }}
            aria-hidden
          />

          <HeroStudio>
            <h1 className="text-[clamp(2.5rem,6.2vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.035em]">
              One link for{" "}
              {/* The motif inside the type: the word sits in a link row. */}
              <span className="bg-gradient-brand shadow-brand inline-block -rotate-[1.5deg] rounded-2xl px-3 pb-1 text-white">
                everything
              </span>{" "}
              you make.
            </h1>

            <p className="text-muted-foreground mt-6 max-w-lg text-lg leading-relaxed">
              {appName} turns your scattered links into one page that actually
              looks like you — and tells you what your audience clicks.
            </p>
          </HeroStudio>

          <div className="pb-14 lg:pb-20">
            <HandleRibbon />
          </div>
        </section>

        {/* Features ------------------------------------------------------ */}
        <section id="features" className="border-t">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:py-24">
            <Reveal>
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                  Everything you need, nothing you don&apos;t
                </h2>
                <p className="text-muted-foreground mt-3 text-lg">
                  Built for people who publish a lot and want one address for
                  all of it. Hover anything below — it does the thing.
                </p>
              </div>
            </Reveal>

            <FeatureBoard qrSvg={qrSvg} />
          </div>
        </section>

        {/* How it works -------------------------------------------------- */}
        <section id="how" className="bg-muted/40 border-t">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:py-24">
            <Reveal>
              <h2 className="max-w-xl text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                Live in three steps
              </h2>
            </Reveal>

            {/* Quiet on purpose: the board above is the loud section, so this
                one carries the sequence and nothing else. */}
            <div className="relative mt-12">
              <div
                className="via-border absolute top-5 right-8 left-8 hidden h-px bg-gradient-to-r from-transparent to-transparent sm:block"
                aria-hidden
              />

              <ol className="relative grid gap-8 sm:grid-cols-3 sm:gap-6">
                {STEPS.map((step, index) => (
                  <li key={step.title} className="sm:pr-6">
                    <Reveal delay={index * 0.08}>
                      <span className="bg-gradient-brand shadow-brand flex size-10 items-center justify-center rounded-full text-sm font-bold text-white">
                        {index + 1}
                      </span>
                      <h3 className="mt-5 text-lg font-semibold">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                        {step.body}
                      </p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* CTA ----------------------------------------------------------- */}
        <section className="border-t">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:py-24">
            <Reveal variant="focus">
              {/* The page's last statement is the motif at full size: one
                  enormous link row, painted with the brand ramp. */}
              <div className="bg-gradient-brand relative isolate overflow-hidden rounded-[2rem] px-6 py-16 text-center text-white sm:px-8 sm:py-20">
                <div
                  className="pointer-events-none absolute -right-32 -bottom-40 -z-10 size-96 rounded-full bg-white/15 blur-3xl"
                  aria-hidden
                />

                <p className="font-mono text-sm text-white/80">
                  {brandHost}/<span className="text-white">your-name</span>
                  <span className="animate-caret ml-px inline-block h-4 w-px translate-y-0.5 bg-white" />
                </p>

                <h2 className="mx-auto mt-5 max-w-2xl text-[clamp(1.875rem,4.4vw,3.25rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
                  Your handle is probably still free
                </h2>

                <p className="mx-auto mt-4 max-w-md text-white/85">
                  Take two minutes, claim it, and paste one link everywhere from
                  now on.
                </p>

                <Button
                  size="xl"
                  variant="secondary"
                  className="mt-9 shadow-lg transition-transform duration-200 hover:-translate-y-0.5"
                  asChild
                >
                  <Link href="/auth/register">Create my page</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-10">
          <div className="text-muted-foreground flex items-center gap-3 text-sm">
            <Wordmark className="text-foreground text-base" />
            <span className="bg-border h-4 w-px" aria-hidden />
            <p className="capitalize">© {new Date().getFullYear()}</p>
          </div>

          <div className="text-muted-foreground flex gap-6 text-sm">
            <Link
              href="/auth/login"
              className="hover:text-foreground transition-colors"
            >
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
