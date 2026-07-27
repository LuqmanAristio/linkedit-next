"use client";

import { SquareUserRound } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { CardProfile } from "@/components/card/cardProfile";
import CreateProfile from "@/components/dialog/createProfile";
import { SkeletonCardProfile } from "@/components/loading/skeletonLoading";
import { useSession } from "@/hooks/useSession";
import { useProfileStore } from "@/stores/profileStores";

export default function ProfileComponents() {
  const profiles = useProfileStore((state) => state.profiles);
  const fetchAndSetProfiles = useProfileStore(
    (state) => state.fetchAndSetProfiles
  );
  const { session, ready } = useSession();
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(
    async (force = false) => {
      if (!session) return;
      await fetchAndSetProfiles(session.userId, session.token, force);
    },
    [session, fetchAndSetProfiles]
  );

  useEffect(() => {
    if (!ready) return;
    if (!session) {
      setLoading(false);
      return;
    }
    refresh().finally(() => setLoading(false));
  }, [ready, session, refresh]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">My pages</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Every bio page you own. Each one has its own handle and links.
          </p>
        </div>
        <CreateProfile />
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonCardProfile key={index} />
          ))}
        </div>
      ) : profiles.length === 0 ? (
        <div className="flex flex-col items-center rounded-xl border border-dashed px-6 py-16 text-center">
          <div className="bg-accent text-accent-foreground flex size-14 items-center justify-center rounded-2xl">
            <SquareUserRound className="size-6" />
          </div>
          <p className="mt-4 text-lg font-semibold">No pages yet</p>
          <p className="text-muted-foreground mt-1 max-w-sm text-sm">
            Claim a handle and you&apos;ll get a shareable page you can fill
            with links.
          </p>
          <div className="mt-6">
            <CreateProfile />
          </div>
        </div>
      ) : (
        <div className="animate-stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {profiles.map((profile) => (
            <CardProfile
              key={profile.id}
              slug={profile.slug}
              title={profile.title}
              bio={profile.bio}
              avatar={profile.avatar}
              views={profile.profile_view_count}
              linkCount={profile.total_link}
              onDeleted={() => refresh(true)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
