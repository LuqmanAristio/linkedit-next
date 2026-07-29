import { create } from "zustand";

import {
  ClickEvent,
  ViewEvent,
  fetchLinkClickEvents,
  fetchProfileViewEvents,
} from "@/api/admin/getAnalytic";

interface AnalyticsState {
  views: ViewEvent[];
  clicks: ClickEvent[];
  /** Width of the click window already fetched, in days. */
  clickDays: number;
  loading: boolean;
  loaded: boolean;
  /**
   * `clickDays` is the widest window the caller will need to render, including
   * whatever a period-over-period comparison requires.
   */
  fetchAnalytics: (
    userId: number,
    token: string,
    clickDays: number
  ) => Promise<void>;
  resetAnalytics: () => void;
}

/**
 * Shared so that Overview and Analytics read one fetch between them.
 *
 * Previously each chart fetched for itself on mount, which meant navigating
 * between the two screens refetched the same events and each panel ran its own
 * loading state — the page settled in three stages instead of one.
 */
let inFlight: Promise<void> | null = null;

export const useAnalyticsStore = create<AnalyticsState>((set, get) => ({
  views: [],
  clicks: [],
  clickDays: 0,
  loading: false,
  loaded: false,

  fetchAnalytics: async (userId, token, clickDays) => {
    const { loaded, clickDays: fetched } = get();

    // Cached, unless this caller needs more history than was fetched before.
    if (loaded && fetched >= clickDays) return;

    if (inFlight) {
      // Let the running fetch settle, then only go again if it came back
      // with a narrower window than this caller asked for.
      await inFlight.catch(() => {});
      if (get().clickDays >= clickDays) return;
    }

    set({ loading: true });

    inFlight = (async () => {
      try {
        const [views, clicks] = await Promise.all([
          fetchProfileViewEvents(userId, token),
          fetchLinkClickEvents(userId, token, clickDays),
        ]);
        set({ views, clicks, clickDays, loaded: true });
      } catch (error) {
        console.error("❌ Failed to fetch analytics:", error);
        set({ loaded: true });
        throw error;
      } finally {
        set({ loading: false });
        inFlight = null;
      }
    })();

    return inFlight;
  },

  resetAnalytics: () => {
    inFlight = null;
    set({ views: [], clicks: [], clickDays: 0, loading: false, loaded: false });
  },
}));
