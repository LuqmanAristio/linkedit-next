"use client";

import { Share2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { HandleCreateLinkClick } from "@/api/admin/addLinkClick";
import { HandleCreateProfileView } from "@/api/admin/addView";
import type { Profile } from "@/api/admin/getProfileBySlug";
import { prefersLightText } from "@/lib/profileStyle";
import { cn } from "@/lib/utils";

import { ProfileRenderer } from "./profileRenderer";
import { ShareDialog } from "./shareDialog";

const appName = process.env.NEXT_PUBLIC_NAME || "Linkedit";

export function PublicProfileView({ profile }: { profile: Profile }) {
  const [sharing, setSharing] = useState(false);
  const counted = useRef(false);
  const light = prefersLightText(profile.style);

  // One view per mount, even though effects run twice in React strict mode.
  useEffect(() => {
    if (counted.current) return;
    counted.current = true;
    HandleCreateProfileView(profile.id);
  }, [profile.id]);

  return (
    <main className="min-h-dvh">
      <ProfileRenderer
        profile={profile}
        className="min-h-dvh"
        onLinkClick={(linkId) => HandleCreateLinkClick(profile.id, linkId)}
        footer={
          <div className="mt-12 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() => setSharing(true)}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium backdrop-blur-sm transition-colors",
                light
                  ? "bg-white/15 text-white hover:bg-white/25"
                  : "bg-black/5 text-black/70 hover:bg-black/10"
              )}
            >
              <Share2 className="size-4" />
              Share this page
            </button>

            <Link
              href="/auth/register"
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold shadow-sm transition-transform hover:-translate-y-0.5",
                light ? "bg-white text-neutral-900" : "bg-neutral-900 text-white"
              )}
            >
              Create your own {appName} page
            </Link>
          </div>
        }
      />

      <ShareDialog
        slug={profile.slug}
        open={sharing}
        onOpenChange={setSharing}
      />
    </main>
  );
}
