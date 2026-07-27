import { ArrowLeft, Link2Off } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="bg-grid flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <div className="bg-accent text-accent-foreground flex size-16 items-center justify-center rounded-2xl">
        <Link2Off className="size-7" />
      </div>

      <h1 className="mt-6 text-3xl font-bold">This page doesn&apos;t exist</h1>
      <p className="text-muted-foreground mt-2 max-w-sm">
        The handle you followed may have been renamed, or the page was never
        created.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/">
            <ArrowLeft className="size-4" />
            Go home
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/auth/register">Claim your own handle</Link>
        </Button>
      </div>
    </main>
  );
}
