"use client";

import {
  ArrowUpRight,
  Eye,
  MousePointerClick,
  Percent,
  SquareUserRound,
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";

import { CardDashboard } from "@/components/card/cardDashboard";
import { StatCard } from "@/components/card/statCard";
import { PageHeader } from "@/components/dashboard/pageHeader";
import { PublicLinkBar } from "@/components/dashboard/publicLinkBar";
import CreateProfile from "@/components/dialog/createProfile";
import {
  SkeletonStatCards,
  SkeletonTable,
} from "@/components/loading/skeletonLoading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/emptyState";
import { useDashboardData } from "@/hooks/useDashboardData";
import { clickThroughRate, periodStats } from "@/lib/analytics";
import { useUserStore } from "@/stores/userStores";

/** The reporting window. Doubled when fetching, to compare against the period before. */
const WINDOW_DAYS = 30;
const COMPARISON_LABEL = `vs previous ${WINDOW_DAYS} days`;

const DashboardComponents = () => {
  const { loading, profiles, links, views, clicks } = useDashboardData(
    WINDOW_DAYS * 2
  );
  const user = useUserStore((state) => state.user);

  const stats = useMemo(() => {
    const viewStats = periodStats(
      views.map((event) => event.at),
      WINDOW_DAYS
    );
    const clickStats = periodStats(
      clicks.map((event) => event.at),
      WINDOW_DAYS
    );
    return {
      views: viewStats,
      clicks: clickStats,
      ctr: clickThroughRate(clickStats.current, viewStats.current),
    };
  }, [views, clicks]);

  /** The page whose link the header offers to copy, and the top-pages ranking. */
  const rankedProfiles = useMemo(
    () =>
      [...profiles].sort(
        (a, b) => b.profile_view_count - a.profile_view_count
      ),
    [profiles]
  );

  const slugById = useMemo(
    () => new Map(profiles.map((profile) => [profile.id, profile.slug])),
    [profiles]
  );

  const topLinks = useMemo(
    () => [...links].sort((a, b) => b.total_click - a.total_click).slice(0, 5),
    [links]
  );

  const firstName = user?.name?.split(" ")[0];
  const primaryProfile = rankedProfiles[0];
  // A "top pages" ranking of one page is not a ranking; it only earns its
  // space once there is something to compare.
  const showPageRanking = profiles.length > 1;

  const header = (
    <PageHeader
      title={firstName ? `Welcome back, ${firstName}` : "Overview"}
      description={
        loading || profiles.length === 0
          ? "How your pages and links are performing."
          : `${profiles.length} ${profiles.length === 1 ? "page" : "pages"} · ${
              links.length
            } ${links.length === 1 ? "link" : "links"}`
      }
      action={primaryProfile && <PublicLinkBar slug={primaryProfile.slug} />}
    />
  );

  // A first-time account has nothing to report, and a screen of zeroes reads
  // as failure rather than as a starting point. One instruction instead.
  if (!loading && profiles.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        {header}
        <EmptyState
          icon={SquareUserRound}
          title="Create your first page"
          description="Claim a handle and you'll get a shareable page you can fill with links. Views and clicks start showing up here once people visit it."
          action={<CreateProfile />}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {header}

      {loading ? (
        <SkeletonStatCards count={3} />
      ) : (
        <div className="animate-stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            label={`Views · ${WINDOW_DAYS}d`}
            value={stats.views.current}
            icon={Eye}
            delta={stats.views.delta}
            deltaLabel={COMPARISON_LABEL}
            hint={stats.views.current > 0 ? "New this period" : "No views yet"}
          />
          <StatCard
            label={`Clicks · ${WINDOW_DAYS}d`}
            value={stats.clicks.current}
            icon={MousePointerClick}
            delta={stats.clicks.delta}
            deltaLabel={COMPARISON_LABEL}
            hint={
              stats.clicks.current > 0 ? "New this period" : "No clicks yet"
            }
          />
          <StatCard
            label="Click rate"
            value={stats.ctr === null ? "—" : `${stats.ctr.toFixed(1)}%`}
            icon={Percent}
            // Deliberately not "visitors who clicked": one visitor can click
            // several links, so this legitimately goes over 100%.
            hint={
              stats.ctr === null ? "Needs views to measure" : "Clicks per page view"
            }
          />
        </div>
      )}

      <div
        className={
          showPageRanking ? "grid gap-6 xl:grid-cols-2" : "grid gap-6"
        }
      >
        <CardDashboard
          title="Top links"
          description="Ranked by total clicks. Select one to edit it."
        >
          {loading ? (
            <SkeletonTable rows={4} />
          ) : topLinks.length === 0 ? (
            <EmptyState
              size="sm"
              title="No links yet"
              description="Add links to a page and they'll be ranked here."
              action={
                primaryProfile && (
                  <Button size="sm" asChild>
                    <Link href={`/dashboard/profile/${primaryProfile.slug}`}>
                      Add a link
                    </Link>
                  </Button>
                )
              }
            />
          ) : (
            <ul className="animate-fade-in divide-y">
              {topLinks.map((link) => {
                const slug = slugById.get(link.profile_id);

                return (
                  <li key={link.id}>
                    {/* The whole row navigates: the useful next step after
                        reading a link's numbers is editing that link. */}
                    <Link
                      href={
                        slug
                          ? `/dashboard/profile/${slug}`
                          : "/dashboard/profile"
                      }
                      className="hover:bg-accent/50 -mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {link.title || "Untitled link"}
                        </p>
                        {/* Which page this link sits on, not its destination
                            URL — the destination is the one thing the owner
                            already knows. */}
                        <p className="text-muted-foreground truncate text-xs">
                          {slug ? `@${slug}` : "Unknown page"}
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
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </CardDashboard>

        {showPageRanking && (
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
            ) : (
              <ul className="animate-fade-in divide-y">
                {rankedProfiles.slice(0, 5).map((profile) => (
                  <li key={profile.id}>
                    <Link
                      href={`/dashboard/profile/${profile.slug}`}
                      className="hover:bg-accent/50 -mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors"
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
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardDashboard>
        )}
      </div>
    </div>
  );
};

export default DashboardComponents;
