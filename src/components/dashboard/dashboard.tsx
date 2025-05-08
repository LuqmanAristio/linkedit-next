"use client";

import { useEffect, useState } from "react";
import { CardDashboard } from "@/components/card/cardDashboard";
import { columnsLink, columnsProfile } from "@/components/table/column";
import { DataTableLink } from "@/components/table/tableLink";
import { DataTableProfile } from "@/components/table/tableProfile";
import { SkeletonAnalytic, SkeletonTable } from "../loading/skeletonTable";

import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { useProfileStore } from "@/stores/profileStores";
import { useLinkStore } from "@/stores/linkStores";

import { LineChart, Line, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { chartConfig, chartData } from "@/libs/api/getAnalytic";

const DashboardComponents = () => {
  const [loading, setLoading] = useState(true);
  const { profiles, fetchAndSetProfiles } = useProfileStore();
  const { links, fetchAndSetLinks } = useLinkStore();

  useEffect(() => {
    const fetchData = async () => {
      const token = getCookie("authToken");
      if (!token) return;

      const decoded = decodeJWT(token);
      const userId = decoded?.user_id;
      if (!userId) return;

      sessionStorage.setItem("user_id", userId);

      try {
        await Promise.all([
          fetchAndSetProfiles(userId, token),
          fetchAndSetLinks(userId, token),
        ]);
      } catch (err) {
        console.error("❌ Failed to load data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="w-full h-[88vh] flex flex-col gap-4">
        <div className="flex gap-4 min-h-[48vh] w-full">
          <CardDashboard className="w-1/2 h-full">
            <h1 className="font-bold text-3xl">Profile List</h1>
            <div className="mt-6">
              <SkeletonTable rows={5} />
            </div>
          </CardDashboard>
          <CardDashboard className="w-1/2 h-full">
            <h1 className="font-bold text-3xl">Link List</h1>
            <div className="mt-6">
              <SkeletonTable rows={5} />
            </div>
          </CardDashboard>
        </div>
        <CardDashboard className="w-full h-4/5">
          <h1 className="font-bold text-3xl">Analytic</h1>
          <div className="mt-6 w-full h-[90%]">
            <SkeletonAnalytic />
          </div>
        </CardDashboard>
      </div>
    );
  }

  return (
    <div className="w-full h-[88vh] flex flex-col gap-4">
      <div className="flex gap-4 min-h-[48vh] w-full">
        <CardDashboard className="w-1/2 h-full">
          <h1 className="font-bold text-3xl">Profile List</h1>
          <div className="mt-3">
            <DataTableProfile columns={columnsProfile} data={profiles} />
          </div>
        </CardDashboard>
        <CardDashboard className="w-1/2 h-full">
          <h1 className="font-bold text-3xl">Link List</h1>
          <div className="mt-3">
            <DataTableLink columns={columnsLink} data={links} />
          </div>
        </CardDashboard>
      </div>
      <CardDashboard className="w-full h-4/5">
        <h1 className="font-bold text-3xl">Analytic</h1>
        <div className="mt-3 w-full h-[90%]">
          <ChartContainer config={chartConfig} className="h-full w-full">
            <LineChart data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Line
                type="linear"
                dataKey="desktop"
                stroke="var(--color-desktop)"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <Line
                type="linear"
                dataKey="mobile"
                stroke="var(--color-mobile)"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ChartContainer>
        </div>
      </CardDashboard>
    </div>
  );
};

export default DashboardComponents;
