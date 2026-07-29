"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { CardDashboard } from "@/components/card/cardDashboard";
import TrafficChart from "@/components/chart/trafficChart";
import ViewsByPageChart from "@/components/chart/viewsByPageChart";
import { PageHeader } from "@/components/dashboard/pageHeader";
import {
  PeriodSelector,
  type Period,
} from "@/components/dashboard/periodSelector";
import {
  SkeletonAnalytic,
  SkeletonTable,
} from "@/components/loading/skeletonLoading";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/emptyState";
import { useDashboardData } from "@/hooks/useDashboardData";
import { clickThroughRate } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Widest period offered, so one fetch covers every selection. */
const MAX_PERIOD = 90;

/**
 * Summary numbers sit in the chart's header rather than in their own stat
 * cards. Overview already answers "how am I doing"; repeating that row here
 * was the reason the two screens read as the same page twice.
 */
function PeriodSummary({
  views,
  clicks,
}: {
  views: number;
  clicks: number;
}) {
  const ctr = clickThroughRate(clicks, views);

  const items = [
    { label: "Views", value: views.toLocaleString(), title: undefined },
    { label: "Clicks", value: clicks.toLocaleString(), title: undefined },
    {
      label: "Click rate",
      value: ctr === null ? "—" : `${ctr.toFixed(1)}%`,
      // Goes over 100% when visitors click more than one link, which is a
      // good result rather than a broken number.
      title: "Clicks per page view",
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
      {items.map((item) => (
        <div key={item.label} title={item.title}>
          <p className="text-muted-foreground text-xs">{item.label}</p>
          <p className="text-lg font-bold tabular-nums">{item.value}</p>
        </div>
      ))}
    </div>
  );
}

export default function Analytic() {
  const [period, setPeriod] = useState<Period>(30);
  const { loading, profiles, links, views, clicks } =
    useDashboardData(MAX_PERIOD);

  const slugById = useMemo(
    () => new Map(profiles.map((profile) => [profile.id, profile.slug])),
    [profiles]
  );

  // One fetch covers the widest period, so switching windows is a filter
  // rather than a round trip.
  const windowed = useMemo(() => {
    const cutoff = Date.now() - period * 24 * 60 * 60 * 1000;
    return {
      views: views.filter((event) => event.at >= cutoff),
      clicks: clicks.filter((event) => event.at >= cutoff),
    };
  }, [views, clicks, period]);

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

  const showPageBreakdown = profiles.length > 1;

  if (!loading && profiles.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader
          title="Analytics"
          description="Where your traffic comes from and what people actually click."
        />
        <EmptyState
          title="Nothing to measure yet"
          description="Create a page and share it — views and clicks will be charted here."
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Analytics"
        description="Where your traffic comes from and what people actually click."
        action={<PeriodSelector value={period} onChange={setPeriod} />}
      />

      <CardDashboard
        title="Traffic"
        description={`Views and clicks per day, last ${period} days.`}
        action={
          !loading && (
            <PeriodSummary
              views={windowed.views.length}
              clicks={windowed.clicks.length}
            />
          )
        }
      >
        {loading ? (
          <SkeletonAnalytic />
        ) : (
          <TrafficChart
            views={windowed.views.map((event) => event.at)}
            clicks={windowed.clicks.map((event) => event.at)}
            days={period}
          />
        )}
      </CardDashboard>

      {showPageBreakdown && (
        <CardDashboard
          title="Views by page"
          description={`Which page is pulling traffic, last ${period} days.`}
        >
          {loading ? (
            <SkeletonAnalytic />
          ) : (
            <ViewsByPageChart
              events={windowed.views}
              slugById={slugById}
              days={period}
            />
          )}
        </CardDashboard>
      )}

      <div className={cn("grid gap-6", showPageBreakdown && "xl:grid-cols-2")}>
        <CardDashboard
          title="Links by clicks"
          description="All time, every link you own."
        >
          {loading ? (
            <SkeletonTable rows={5} />
          ) : rankedLinks.length === 0 ? (
            <EmptyState size="sm" title="No links yet" />
          ) : (
            <ul className="animate-fade-in divide-y">
              {rankedLinks.map((link) => {
                const slug = slugById.get(link.profile_id);

                return (
                  <li key={link.id}>
                    <Link
                      href={
                        slug ? `/dashboard/profile/${slug}` : "/dashboard/profile"
                      }
                      className="hover:bg-accent/50 -mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {link.title || "Untitled link"}
                        </p>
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
                        {link.total_click.toLocaleString()}
                      </Badge>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </CardDashboard>

        {showPageBreakdown && (
          <CardDashboard
            title="Pages by views"
            description="All time, every page you own."
          >
            {loading ? (
              <SkeletonTable rows={5} />
            ) : (
              <ul className="animate-fade-in divide-y">
                {rankedProfiles.map((profile) => (
                  <li key={profile.id}>
                    <Link
                      href={`/dashboard/profile/${profile.slug}`}
                      className="hover:bg-accent/50 -mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors"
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
}
