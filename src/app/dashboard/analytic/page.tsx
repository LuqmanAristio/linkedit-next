"use client";

import { Eye, MousePointerClick } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { CardDashboard } from "@/components/card/cardDashboard";
import { StatCard } from "@/components/card/statCard";
import LinkClickChart from "@/components/chart/linkClickChart";
import ProfileClickChart from "@/components/chart/profileClickChart";
import {
  SkeletonAnalytic,
  SkeletonStatCards,
  SkeletonTable,
} from "@/components/loading/skeletonLoading";
import { Badge } from "@/components/ui/badge";
import { useSession } from "@/hooks/useSession";
import { useLinkStore } from "@/stores/linkStores";
import { useProfileStore } from "@/stores/profileStores";

export default function Analytic() {
  const [loading, setLoading] = useState(true);
  const { session, ready } = useSession();
  const { profiles, fetchAndSetProfiles } = useProfileStore();
  const { links, fetchAndSetLinks } = useLinkStore();

  useEffect(() => {
    if (!ready) return;
    if (!session) {
      setLoading(false);
      return;
    }

    Promise.all([
      fetchAndSetProfiles(session.userId, session.token),
      fetchAndSetLinks(session.userId, session.token),
    ])
      .catch((error) => toast.error(`Could not load analytics: ${error}`))
      .finally(() => setLoading(false));
  }, [ready, session, fetchAndSetProfiles, fetchAndSetLinks]);

  const totals = useMemo(
    () => ({
      views: profiles.reduce(
        (sum, profile) => sum + (profile.profile_view_count ?? 0),
        0
      ),
      clicks: links.reduce((sum, link) => sum + (link.total_click ?? 0), 0),
    }),
    [profiles, links]
  );

  const rankedProfiles = useMemo(
    () =>
      [...profiles].sort(
        (a, b) => b.profile_view_count - a.profile_view_count
      ),
    [profiles]
  );

  const rankedLinks = useMemo(
    () => [...links].sort((a, b) => b.total_click - a.total_click),
    [links]
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Where your traffic comes from and what people actually click.
        </p>
      </div>

      {loading ? (
        <SkeletonStatCards count={2} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <StatCard
            label="Total page views"
            value={totals.views}
            icon={Eye}
            hint={`${profiles.length} pages`}
          />
          <StatCard
            label="Total link clicks"
            value={totals.clicks}
            icon={MousePointerClick}
            hint={`${links.length} links`}
          />
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        <CardDashboard
          title="Views by month"
          description="Per page, last 5 months."
        >
          {loading ? <SkeletonAnalytic /> : <ProfileClickChart />}
        </CardDashboard>

        <CardDashboard
          title="Clicks by day"
          description="All links, last 7 days."
        >
          {loading ? <SkeletonAnalytic /> : <LinkClickChart />}
        </CardDashboard>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <CardDashboard title="Pages by views">
          {loading ? (
            <SkeletonTable rows={5} />
          ) : rankedProfiles.length === 0 ? (
            <p className="text-muted-foreground py-8 text-center text-sm">
              No pages yet.
            </p>
          ) : (
            <ul className="divide-y">
              {rankedProfiles.map((profile) => (
                <li
                  key={profile.id}
                  className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <span className="min-w-0 flex-1 truncate text-sm font-medium">
                    @{profile.slug}
                  </span>
                  <span className="text-muted-foreground shrink-0 text-xs">
                    {profile.total_link} links
                  </span>
                  <Badge variant="brand" className="shrink-0 tabular-nums">
                    {profile.profile_view_count.toLocaleString()}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </CardDashboard>

        <CardDashboard title="Links by clicks">
          {loading ? (
            <SkeletonTable rows={5} />
          ) : rankedLinks.length === 0 ? (
            <p className="text-muted-foreground py-8 text-center text-sm">
              No links yet.
            </p>
          ) : (
            <ul className="divide-y">
              {rankedLinks.map((link, index) => (
                <li
                  key={`${link.profile_id}-${link.url}-${index}`}
                  className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {link.title || "Untitled link"}
                    </p>
                    <p className="text-muted-foreground truncate text-xs">
                      {link.url}
                    </p>
                  </div>
                  <Badge variant="brand" className="shrink-0 tabular-nums">
                    {link.total_click.toLocaleString()}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </CardDashboard>
      </div>
    </div>
  );
}
