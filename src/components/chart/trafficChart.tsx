"use client";

import { useMemo } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { dailySeries } from "@/lib/analytics";

const config = {
  views: { label: "Views", color: "var(--chart-1)" },
  clicks: { label: "Clicks", color: "var(--chart-2)" },
} satisfies ChartConfig;

interface TrafficChartProps {
  /** Event timestamps, epoch ms. */
  views: number[];
  clicks: number[];
  days: number;
}

/** "12 Mar" — enough to locate a spike without crowding the axis. */
function formatDay(day: string) {
  const date = new Date(`${day}T00:00:00`);
  if (Number.isNaN(date.getTime())) return day;
  return date.toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

/**
 * Views against clicks, one point per day.
 *
 * Both series share an axis on purpose: the gap between them is the story —
 * traffic that arrives and leaves without clicking anything is the problem
 * this screen exists to surface. The previous monthly buckets could not show
 * it, and could not show the effect of sharing a page yesterday.
 */
export default function TrafficChart({ views, clicks, days }: TrafficChartProps) {
  const data = useMemo(() => {
    const viewsByDay = dailySeries(views, days);
    const clicksByDay = dailySeries(clicks, days);
    return viewsByDay.map((point, index) => ({
      day: point.day,
      views: point.count,
      clicks: clicksByDay[index]?.count ?? 0,
    }));
  }, [views, clicks, days]);

  const total = views.length + clicks.length;

  if (total === 0) {
    return (
      <div className="text-muted-foreground flex h-64 flex-col items-center justify-center gap-1 text-sm">
        <p className="font-medium">Nothing in this period</p>
        <p className="text-xs">Share your page and this chart fills in.</p>
      </div>
    );
  }

  // Daily labels stop being legible somewhere past a fortnight.
  const tickInterval = days > 30 ? 6 : days > 14 ? 2 : 0;

  return (
    <ChartContainer config={config} className="h-64 w-full">
      <AreaChart data={data} margin={{ left: -16, right: 8, top: 8 }}>
        <defs>
          {(["views", "clicks"] as const).map((key) => (
            <linearGradient key={key} id={`fill-${key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={config[key].color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={config[key].color} stopOpacity={0.02} />
            </linearGradient>
          ))}
        </defs>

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
          content={<ChartTooltipContent labelFormatter={formatDay} />}
        />
        <ChartLegend content={<ChartLegendContent />} />

        {(["views", "clicks"] as const).map((key) => (
          <Area
            key={key}
            type="monotone"
            dataKey={key}
            stroke={config[key].color}
            strokeWidth={2}
            fill={`url(#fill-${key})`}
            dot={false}
            activeDot={{ r: 4 }}
          />
        ))}
      </AreaChart>
    </ChartContainer>
  );
}
