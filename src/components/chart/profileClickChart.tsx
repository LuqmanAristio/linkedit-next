import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "../ui/chart";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { chartConfig } from "@/api/admin/getAnalytic";
import {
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

export default function ProfileClickChart() {
  const [formattedData, setFormattedData] = useState<FormattedDataItem[]>([]);
  const [chartData, setChartData] = useState<ChartDataByProfile[]>([]);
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
    <div className="mt-6 w-full -ml-6 md:ml-0 h-[90%] flex items-center justify-center">
      {formattedData.length === 0 ? (
        <div className="text-center text-gray-500 text-sm">
          Nothing to show yet.
        </div>
      ) : (
        <ChartContainer config={chartConfig} className="h-full w-full md:mr-14 mr-0">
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
            <ChartTooltip
              content={<ChartTooltipContent extraLabel="clicks" />}
            />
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
      )}
    </div>
  );
}
