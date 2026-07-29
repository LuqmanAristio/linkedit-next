"use client";

import { useMemo } from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import type { ViewEvent } from "@/api/admin/getAnalytic";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { dailySeries } from "@/lib/analytics";

/** Series colours come from the theme so they track light/dark mode. */
const SERIES_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

interface ViewsByPageChartProps {
  events: ViewEvent[];
  slugById: Map<number, string>;
  days: number;
}

function formatDay(day: string) {
  const date = new Date(`${day}T00:00:00`);
  if (Number.isNaN(date.getTime())) return day;
  return date.toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

/**
 * Views split per page, for accounts running more than one.
 *
 * Lines rather than stacked areas: the question here is which page is pulling
 * traffic, which is a comparison between series, not a total.
 */
export default function ViewsByPageChart({
  events,
  slugById,
  days,
}: ViewsByPageChartProps) {
  const { data, config } = useMemo(() => {
    const byProfile = new Map<number, number[]>();
    for (const event of events) {
      const existing = byProfile.get(event.profileId);
      if (existing) existing.push(event.at);
      else byProfile.set(event.profileId, [event.at]);
    }

    // Busiest pages first, so the legend order matches what the eye picks out.
    const ranked = [...byProfile.entries()]
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, SERIES_COLORS.length);

    const chartConfig: ChartConfig = {};
    const columns: { key: string; series: { day: string; count: number }[] }[] =
      [];

    ranked.forEach(([profileId, timestamps], index) => {
      const key = slugById.get(profileId) ?? `profile-${profileId}`;
      chartConfig[key] = {
        label: `@${key}`,
        color: SERIES_COLORS[index % SERIES_COLORS.length],
      };
      columns.push({ key, series: dailySeries(timestamps, days) });
    });

    const rows =
      columns[0]?.series.map((point, index) => {
        const row: Record<string, string | number> = { day: point.day };
        for (const column of columns) {
          row[column.key] = column.series[index]?.count ?? 0;
        }
        return row;
      }) ?? [];

    return { data: rows, config: chartConfig };
  }, [events, slugById, days]);

  const keys = Object.keys(config);

  if (keys.length === 0) {
    return (
      <div className="text-muted-foreground flex h-64 flex-col items-center justify-center gap-1 text-sm">
        <p className="font-medium">No views in this period</p>
        <p className="text-xs">Per-page traffic appears once someone visits.</p>
      </div>
    );
  }

  const tickInterval = days > 30 ? 6 : days > 14 ? 2 : 0;

  return (
    <ChartContainer config={config} className="h-64 w-full">
      <LineChart data={data} margin={{ left: -16, right: 8, top: 8 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          interval={tickInterval}
          tickFormatter={formatDay}
        />
        <YAxis tickLine={false} axisLine={false} allowDecimals={false} width={44} />
        <ChartTooltip
          content={<ChartTooltipContent labelFormatter={formatDay} extraLabel="views" />}
        />
        <ChartLegend content={<ChartLegendContent />} />

        {keys.map((key, index) => (
          <Line
            key={key}
            type="monotone"
            dataKey={key}
            stroke={SERIES_COLORS[index % SERIES_COLORS.length]}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        ))}
      </LineChart>
    </ChartContainer>
  );
}
