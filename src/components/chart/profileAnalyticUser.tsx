import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { CardDashboard } from "../card/cardDashboard";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "../ui/chart";
import {
  chartConfig,
  fetchProfileViews,
  ChartDataByProfile,
  FormattedDataItem,
} from "@/api/admin/getAnalytic";
import { useEffect, useState } from "react";
import { useProfileStore } from "@/stores/profileStores";

type MergedChartData = {
  month: string;
  [key: string]: string | number;
};

export default function ProfileAnalyticUser() {
  const [chartData, setChartData] = useState<ChartDataByProfile[]>([]);
  const [formattedData, setFormattedData] = useState<FormattedDataItem[]>([]);
  const profiles = useProfileStore((state) => state.profiles);

  const convertIDtoSlug = (profile_id: number) => {
    const profile = profiles.find((p) => p.id === profile_id);
    const slug = profile?.slug ?? `profile-${profile_id}`;
    return slug;
  };

  useEffect(() => {
    fetchProfileViews()
      .then((data) => setChartData(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (chartData.length === 0) {
      setFormattedData([]);
      return;
    }

    const months = chartData[0]?.data.map((d) => d.month) || [];

    const mergedData = months.map((month) => {
      const entry: MergedChartData = { month };
      chartData.forEach(({ profileId, data }) => {
        const monthData = data.find((d) => d.month === month);
        entry[convertIDtoSlug(profileId)] = monthData ? monthData.count : 0;
      });
      return entry;
    });

    setFormattedData(mergedData);
  }, [chartData]);

  const colors = [
    "#8884d8",
    "#82ca9d",
    "#ff7300",
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
  ];

  return (
    <CardDashboard className="w-full h-4/5">
      <h1 className="font-bold text-xl">Profile Views</h1>
      <div className="mt-6 w-full h-[90%]">
        <ChartContainer config={chartConfig} className="h-full w-full">
          <LineChart data={formattedData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
              domain={["auto", "auto"]}
            />
            <ChartTooltip content={<ChartTooltipContent extraLabel="clicks"/>} />
            <ChartLegend content={<ChartLegendContent />} />
            {chartData.map(({ profileId }, index) => (
              <Line
                key={profileId}
                type="linear"
                dataKey={convertIDtoSlug(profileId)}
                stroke={colors[index % colors.length]}
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            ))}
          </LineChart>
        </ChartContainer>
      </div>
    </CardDashboard>
  );
}
