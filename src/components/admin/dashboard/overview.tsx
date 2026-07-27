"use client";

import { ChartSpline, Link2, MousePointerClick, Users } from "lucide-react";
import { useEffect, useState } from "react";

import {
  fetchActiveLinks,
  fetchInactiveLinks,
  fetchTotalLinkClicked,
} from "@/api/superadmin/dashboardLink";
import { fetchActiveProfiles } from "@/api/superadmin/dashboardProfile";
import {
  fetchActiveUsers,
  fetchInactiveUsers,
} from "@/api/superadmin/dashboardUser";
import { StatCard } from "@/components/card/statCard";
import { SkeletonStatCards } from "@/components/loading/skeletonLoading";
import { useSession } from "@/hooks/useSession";

interface Totals {
  activeUsers: number;
  inactiveUsers: number;
  activeProfiles: number;
  activeLinks: number;
  inactiveLinks: number;
  linkClicks: number;
}

const OverviewAdmin = () => {
  const [totals, setTotals] = useState<Totals | null>(null);
  const { session, ready } = useSession();

  useEffect(() => {
    if (!ready || !session) return;
    const { token } = session;

    // Independent endpoints, so fetch them together rather than in sequence.
    Promise.all([
      fetchActiveLinks(token),
      fetchInactiveLinks(token),
      fetchActiveUsers(token),
      fetchInactiveUsers(token),
      fetchActiveProfiles(token),
      fetchTotalLinkClicked(token),
    ])
      .then(
        ([
          activeLinks,
          inactiveLinks,
          activeUsers,
          inactiveUsers,
          activeProfiles,
          clicks,
        ]) =>
          setTotals({
            activeLinks: activeLinks.active_links_count ?? 0,
            inactiveLinks: inactiveLinks.inactive_links_count ?? 0,
            activeUsers: activeUsers.active_users_count ?? 0,
            inactiveUsers: inactiveUsers.inactive_users_count ?? 0,
            activeProfiles: activeProfiles.active_profiles_count ?? 0,
            linkClicks: clicks.total ?? 0,
          })
      )
      .catch(() => setTotals(null));
  }, [ready, session]);

  if (!totals) return <SkeletonStatCards />;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Active users"
        value={totals.activeUsers}
        icon={Users}
        hint={`${totals.inactiveUsers} unverified`}
      />
      <StatCard
        label="Active pages"
        value={totals.activeProfiles}
        icon={ChartSpline}
      />
      <StatCard
        label="Active links"
        value={totals.activeLinks}
        icon={Link2}
        hint={`${totals.inactiveLinks} hidden`}
      />
      <StatCard
        label="Link clicks"
        value={totals.linkClicks}
        icon={MousePointerClick}
        hint="All time"
      />
    </div>
  );
};

export default OverviewAdmin;
