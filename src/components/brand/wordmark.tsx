import { cn } from "@/lib/utils";

const appName = process.env.NEXT_PUBLIC_NAME || "Linkedit";

/**
 * The product wordmark: lowercase name followed by a brand-coloured dot.
 *
 * Kept in one place because it appears on three unrelated surfaces — the
 * landing header, the auth shell and the app sidebar — and those drifted
 * apart the last time each was edited on its own.
 *
 * Renders a span so the caller decides whether it is a link, a button label
 * or plain text.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("lowercase", className)}>
      <span className="font-semibold tracking-tight">{appName}</span>
      <span className="text-brand">.</span>
    </span>
  );
}
