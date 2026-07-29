/**
 * Derivations over raw analytics events.
 *
 * All bucketing is done in the viewer's local timezone. The previous code
 * keyed days off `toISOString()`, which is UTC, so a click at 8pm in Jakarta
 * landed on the following day's bar.
 */

const DAY_MS = 24 * 60 * 60 * 1000;

/** Midnight local time on the day `ms` falls in. */
export function startOfDay(ms: number): number {
  const date = new Date(ms);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

/** Local "YYYY-MM-DD", used as a bucket key and as a chart x-value. */
export function dayKey(ms: number): string {
  const date = new Date(ms);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export interface PeriodStats {
  /** Events inside the trailing window of `days` days, today included. */
  current: number;
  /** Events in the equally long window immediately before it. */
  previous: number;
  /**
   * Percentage change, or null when there is no baseline to compare against —
   * a jump from zero has no meaningful percentage, so callers show "new"
   * rather than "+100%".
   */
  delta: number | null;
}

/** Splits timestamps into the trailing window and the one before it. */
export function periodStats(
  timestamps: number[],
  days: number,
  now: number = Date.now()
): PeriodStats {
  const currentStart = startOfDay(now) - (days - 1) * DAY_MS;
  const previousStart = currentStart - days * DAY_MS;

  let current = 0;
  let previous = 0;

  for (const at of timestamps) {
    if (at >= currentStart) current += 1;
    else if (at >= previousStart) previous += 1;
  }

  const delta =
    previous > 0 ? ((current - previous) / previous) * 100 : null;

  return { current, previous, delta };
}

export interface DailyPoint {
  day: string;
  count: number;
}

/** One bucket per day for the trailing window, zero-filled and in order. */
export function dailySeries(
  timestamps: number[],
  days: number,
  now: number = Date.now()
): DailyPoint[] {
  const today = startOfDay(now);
  const counts = new Map<string, number>();

  for (let i = days - 1; i >= 0; i--) {
    counts.set(dayKey(today - i * DAY_MS), 0);
  }

  for (const at of timestamps) {
    const key = dayKey(at);
    const existing = counts.get(key);
    if (existing !== undefined) counts.set(key, existing + 1);
  }

  return Array.from(counts, ([day, count]) => ({ day, count }));
}

/**
 * Clicks as a percentage of page views.
 *
 * Not a "share of visitors who clicked" — a single visitor can click several
 * links, so this exceeds 100% on an engaged page and must not be capped.
 *
 * Returns null when nobody has seen the page yet: a rate over zero views is
 * unknown, not 0%, and rendering it as 0% reads like a failure.
 */
export function clickThroughRate(
  clicks: number,
  views: number
): number | null {
  if (views <= 0) return null;
  return (clicks / views) * 100;
}

