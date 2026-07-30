import { Plus } from "lucide-react";

import { displayProfileUrl } from "@/lib/publicUrl";

/**
 * Built on native <details>/<summary>: open/close, keyboard focus and
 * screen-reader state come from the browser, and the answers stay in the DOM
 * for search engines. No client bundle for what is ultimately static text.
 */

const QUESTIONS = [
  {
    q: "What actually is a link page?",
    a: `One page that holds all your links, at a web address you pick — ${displayProfileUrl(
      "your-name"
    )}. You paste that single address into every bio you have, and update what it points to whenever you like.`,
  },
  {
    q: "Do I need to know how to build a website?",
    a: "No. You fill in a title, add your links, and pick your colours. There's nothing to install, host or deploy, and a preview beside the editor shows the result as you type.",
  },
  {
    q: "How much does it cost?",
    a: "It's free while we're in beta, and no card is asked for at sign-up. If paid plans arrive later, the pages you've already made keep working.",
  },
  {
    q: "Can I change my handle after I pick it?",
    a: "Yes, any time from your settings. The old address stops working once you switch, so update your bios after you change it.",
  },
  {
    q: "What can I see about my visitors?",
    a: "Page views by month and clicks per link by day — enough to tell which links earn their place. No personal data about individual visitors is collected.",
  },
  {
    q: "Can I run more than one page?",
    a: "Yes. One account can hold as many pages as you want, each with its own handle, links and styling — handy for keeping a side project separate from your main profile.",
  },
];

export function Faq() {
  // overflow-hidden so the summary hover fill is clipped by the radius.
  return (
    <div className="divide-y overflow-hidden rounded-2xl border">
      {QUESTIONS.map(({ q, a }) => (
        <details key={q} className="group">
          <summary className="hover:bg-muted/50 focus-visible:ring-ring flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
            {q}
            <Plus
              className="text-muted-foreground size-4 shrink-0 transition-transform duration-200 group-open:rotate-45"
              aria-hidden
            />
          </summary>
          <p className="text-muted-foreground px-5 pb-5 text-sm leading-relaxed">
            {a}
          </p>
        </details>
      ))}
    </div>
  );
}
