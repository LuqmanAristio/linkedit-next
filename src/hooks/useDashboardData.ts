"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { useSession } from "@/hooks/useSession";
import { useAnalyticsStore } from "@/stores/analyticsStores";
import { useLinkStore } from "@/stores/linkStores";
import { useProfileStore } from "@/stores/profileStores";

/**
 * Everything the Overview and Analytics screens read, loaded as one unit.
 *
 * Both screens need pages, links and raw events together, and resolving them
 * separately made the layout settle in stages — stat cards first, then tables,
 * then each chart on its own. One `loading` flag keeps the screen arriving in
 * a single step.
 *
 * @param clickDays widest click history the caller will render, comparison
 *   window included.
 */
export function useDashboardData(clickDays: number) {
  const [loading, setLoading] = useState(true);
  const { session, ready } = useSession();

  const { profiles, fetchAndSetProfiles } = useProfileStore();
  const { links, fetchAndSetLinks } = useLinkStore();
  const { views, clicks, fetchAnalytics } = useAnalyticsStore();

  useEffect(() => {
    if (!ready) return;
    if (!session) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    Promise.all([
      fetchAndSetProfiles(session.userId, session.token),
      fetchAndSetLinks(session.userId, session.token),
      fetchAnalytics(session.userId, session.token, clickDays),
    ])
      .catch((error) => toast.error(`Could not load your data: ${error}`))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [
    ready,
    session,
    clickDays,
    fetchAndSetProfiles,
    fetchAndSetLinks,
    fetchAnalytics,
  ]);

  return { loading, profiles, links, views, clicks, session };
}
