"use client";

import {
  ArrowUpRight,
  Eye,
  Link2,
  MousePointerClick,
  Plus,
  SquareUserRound,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { CardDashboard } from "@/components/card/cardDashboard";
import { StatCard } from "@/components/card/statCard";
import ProfileAnalyticUser from "@/components/chart/profileAnalyticUser";
import {
  SkeletonAnalytic,
  SkeletonStatCards,
  SkeletonTable,
} from "@/components/loading/skeletonLoading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useSession } from "@/hooks/useSession";
import { useLinkStore } from "@/stores/linkStores";
import { useProfileStore } from "@/stores/profileStores";
import { useUserStore } from "@/stores/userStores";

const DashboardComponents = () => {
  const [loading, setLoading] = useState(true);
  const { session, ready } = useSession();
  const { profiles, fetchAndSetProfiles } = useProfileStore();
  const { links, fetchAndSetLinks } = useLinkStore();
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    if (!ready) return;
    if (!session) {
      setLoading(false);
      return;
    }

    sessionStorage.setItem("user_id", String(session.userId));

    Promise.all([
      fetchAndSetProfiles(session.userId, session.token),
      fetchAndSetLinks(session.userId, session.token),
    ])
      .catch((error) => toast.error(`Could not load your data: ${error}`))
      .finally(() => setLoading(false));
  }, [ready, session, fetchAndSetProfiles, fetchAndSetLinks]);

  const stats = useMemo(() => {
    const totalViews = profiles.reduce(
      (sum, profile) => sum + (profile.profile_view_count ?? 0),
      0
    );
    const totalClicks = links.reduce(
      (sum, link) => sum + (link.total_click ?? 0),
      0
    );
    return { totalViews, totalClicks };
  }, [profiles, links]);

  const topProfiles = useMemo(
    () =>
      [...profiles]
        .sort((a, b) => b.profile_view_count - a.profile_view_count)
        .slice(0, 5),
    [profiles]
  );

  const topLinks = useMemo(
    () => [...links].sort((a, b) => b.total_click - a.total_click).slice(0, 5),
    [links]
  );

  const firstName = user?.name?.split(" ")[0];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            {firstName ? `Welcome back, ${firstName}` : "Overview"}
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            How your pages and links are performing.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/profile">
            <Plus className="size-4" />
            Manage pages
          </Link>
        </Button>
      </div>

      {loading ? (
        <SkeletonStatCards />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Pages"
            value={profiles.length}
            icon={SquareUserRound}
          />
          <StatCard label="Links" value={links.length} icon={Link2} />
          <StatCard
            label="Total views"
            value={stats.totalViews}
            icon={Eye}
            hint="Across every page"
          />
          <StatCard
            label="Link clicks"
            value={stats.totalClicks}
            icon={MousePointerClick}
            hint="All time"
          />
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        <CardDashboard
          title="Top pages"
          description="Ranked by total views."
          action={
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/profile">
                View all
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          }
        >
          {loading ? (
            <SkeletonTable rows={4} />
          ) : topProfiles.length === 0 ? (
            <EmptyState
              message="No pages yet"
              hint="Create your first page to start collecting links."
              action={
                <Button size="sm" asChild>
                  <Link href="/dashboard/profile">Create a page</Link>
                </Button>
              }
            />
          ) : (
            <ul className="divide-y">
              {topProfiles.map((profile) => (
                <li
                  key={profile.id}
                  className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {profile.title || `@${profile.slug}`}
                    </p>
                    <p className="text-muted-foreground truncate text-xs">
                      @{profile.slug} · {profile.total_link} links
                    </p>
                  </div>
                  <Badge variant="brand" className="shrink-0 tabular-nums">
                    {profile.profile_view_count.toLocaleString()} views
                  </Badge>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Edit ${profile.slug}`}
                    asChild
                  >
                    <Link href={`/dashboard/profile/${profile.slug}`}>
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </CardDashboard>

        <CardDashboard
          title="Top links"
          description="Ranked by total clicks."
        >
          {loading ? (
            <SkeletonTable rows={4} />
          ) : topLinks.length === 0 ? (
            <EmptyState
              message="No links yet"
              hint="Links you add to a page show up here."
            />
          ) : (
            <ul className="divide-y">
              {topLinks.map((link, index) => (
                <li
                  key={`${link.profile_id}-${link.url}-${index}`}
                  className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {link.title || "Untitled link"}
                    </p>
                    <p className="text-muted-foreground truncate text-xs">
                      {link.url}
                    </p>
                  </div>
                  {!link.is_active && (
                    <Badge variant="secondary" className="shrink-0">
                      Hidden
                    </Badge>
                  )}
                  <Badge variant="brand" className="shrink-0 tabular-nums">
                    {link.total_click.toLocaleString()} clicks
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </CardDashboard>
      </div>

      {loading ? (
        <CardDashboard title="Page views">
          <SkeletonAnalytic />
        </CardDashboard>
      ) : (
        <ProfileAnalyticUser />
      )}
    </div>
  );
};

function EmptyState({
  message,
  hint,
  action,
}: {
  message: string;
  hint: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed px-4 py-10 text-center">
      <p className="text-sm font-semibold">{message}</p>
      <p className="text-muted-foreground mt-1 text-xs">{hint}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export default DashboardComponents;
