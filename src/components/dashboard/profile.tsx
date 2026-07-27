"use client";

import { SquareUserRound } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { CardProfile } from "@/components/card/cardProfile";
import { PageHeader } from "@/components/dashboard/pageHeader";
import CreateProfile from "@/components/dialog/createProfile";
import { SkeletonCardProfile } from "@/components/loading/skeletonLoading";
import { EmptyState } from "@/components/ui/emptyState";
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
      <PageHeader
        title="My pages"
        description="Every bio page you own. Each one has its own handle and links."
        action={<CreateProfile />}
      />

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonCardProfile key={index} />
          ))}
        </div>
      ) : profiles.length === 0 ? (
        <EmptyState
          icon={SquareUserRound}
          title="No pages yet"
          description="Claim a handle and you'll get a shareable page you can fill with links."
          action={<CreateProfile />}
        />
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
