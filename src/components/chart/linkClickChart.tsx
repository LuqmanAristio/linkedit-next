"use client";

import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  LinkClickData,
  fetchLast7DaysLinkClicksByUser,
} from "@/api/admin/getAnalytic";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const config = {
  count: { label: "Clicks", color: "var(--chart-1)" },
} satisfies ChartConfig;

/** Short weekday label, e.g. "Mon 14". */
function formatDay(day: string) {
  const date = new Date(day);
  if (Number.isNaN(date.getTime())) return day;
  return date.toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
  });
}

export default function LinkClickChart() {
  const [data, setData] = useState<LinkClickData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLast7DaysLinkClicksByUser()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="text-muted-foreground flex h-64 items-center justify-center text-sm">
        Loading clicks…
      </div>
    );
  }

  const total = data.reduce((sum, point) => sum + point.count, 0);

  if (total === 0) {
    return (
      <div className="text-muted-foreground flex h-64 flex-col items-center justify-center gap-1 text-sm">
        <p className="font-medium">No clicks in the last 7 days</p>
        <p className="text-xs">Clicks on your links will appear here.</p>
      </div>
    );
  }

  return (
    <ChartContainer config={config} className="h-64 w-full">
      <BarChart data={data} margin={{ left: -16, right: 8, top: 8 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          tickFormatter={formatDay}
        />
        <YAxis tickLine={false} axisLine={false} allowDecimals={false} width={44} />
        <ChartTooltip
          content={<ChartTooltipContent labelFormatter={formatDay} />}
        />
        <Bar
          dataKey="count"
          fill="var(--chart-1)"
          radius={[6, 6, 0, 0]}
          maxBarSize={48}
        />
      </BarChart>
    </ChartContainer>
  );
}
