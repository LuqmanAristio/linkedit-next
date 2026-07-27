"use client";

import { useEffect, useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartDataByProfile,
  FormattedDataItem,
  fetchProfileViews,
} from "@/api/admin/getAnalytic";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useProfileStore } from "@/stores/profileStores";

/** Series colours come from the theme so they track light/dark mode. */
const SERIES_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

export default function ProfileClickChart() {
  const [raw, setRaw] = useState<ChartDataByProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const profiles = useProfileStore((state) => state.profiles);

  useEffect(() => {
    fetchProfileViews()
      .then(setRaw)
      .catch(() => setRaw([]))
      .finally(() => setLoading(false));
  }, []);

  const slugFor = useMemo(() => {
    const bySlug = new Map(profiles.map((p) => [p.id, p.slug]));
    return (profileId: number) => bySlug.get(profileId) ?? `profile-${profileId}`;
  }, [profiles]);

  const { data, config } = useMemo(() => {
    if (raw.length === 0) {
      return { data: [] as FormattedDataItem[], config: {} as ChartConfig };
    }

    const months = raw[0]?.data?.map((point) => point.month) ?? [];

    const merged: FormattedDataItem[] = months.map((month) => {
      const row: FormattedDataItem = { month };
      raw.forEach(({ profileId, data: series }) => {
        row[slugFor(profileId)] =
          series?.find((point) => point.month === month)?.count ?? 0;
      });
      return row;
    });

    const chartConfig: ChartConfig = Object.fromEntries(
      raw.map(({ profileId }, index) => [
        slugFor(profileId),
        {
          label: `@${slugFor(profileId)}`,
          color: SERIES_COLORS[index % SERIES_COLORS.length],
        },
      ])
    );

    return { data: merged, config: chartConfig };
  }, [raw, slugFor]);

  if (loading) {
    return (
      <div className="text-muted-foreground flex h-64 items-center justify-center text-sm">
        Loading views…
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-muted-foreground flex h-64 flex-col items-center justify-center gap-1 text-sm">
        <p className="font-medium">No views yet</p>
        <p className="text-xs">Share your page and this chart fills in.</p>
      </div>
    );
  }

  const keys = Object.keys(config);

  return (
    <ChartContainer config={config} className="h-64 w-full">
      <AreaChart data={data} margin={{ left: -16, right: 8, top: 8 }}>
        <defs>
          {keys.map((key, index) => (
            <linearGradient
              key={key}
              id={`fill-${key}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor={SERIES_COLORS[index % SERIES_COLORS.length]}
                stopOpacity={0.35}
              />
              <stop
                offset="100%"
                stopColor={SERIES_COLORS[index % SERIES_COLORS.length]}
                stopOpacity={0.02}
              />
            </linearGradient>
          ))}
        </defs>

        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          tickFormatter={(value: string) => value.slice(0, 3)}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
          width={44}
        />
        <ChartTooltip content={<ChartTooltipContent extraLabel="views" />} />
        <ChartLegend content={<ChartLegendContent />} />

        {keys.map((key, index) => (
          <Area
            key={key}
            type="monotone"
            dataKey={key}
            stroke={SERIES_COLORS[index % SERIES_COLORS.length]}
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
