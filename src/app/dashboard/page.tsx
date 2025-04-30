"use client";

import { CardDashboard } from "@/components/card/card";
import { columnsLink, columnsProfile } from "@/components/table/column";
import { DataTableLink } from "@/components/table/tableLink";
import { DataTableProfile } from "@/components/table/tableProfile";

import { decodeJWT } from "@/helper/decrypt";
import { fetchLinks, Link } from "@/libs/api/getLinks";
import { fetchProfiles, Profile } from "@/libs/api/getProfiles";
import { useEffect, useState } from "react";

import { LineChart, Line, CartesianGrid, XAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const Dashboard = () => {
  const [profile, setProfile] = useState<Profile[]>([]);
  const [links, setLinks] = useState<Link[]>([]);

  useEffect(() => {
    const token = getCookie("authToken");
    if (!token) return;

    const decoded = decodeJWT(token);
    const userId = decoded?.user_id;

    if (userId) {
      fetchProfiles(userId, token)
        .then((profile) => {
          setProfile([profile]);
          return fetchLinks(userId, token);
        })
        .then((linkData) => {
          setLinks(linkData);
        })
        .catch((err) => {
          console.error("❌ Failed to load data:", err);
        });
    }
  }, []);

  // useEffect(() => {
  //   console.log(profile);
  //   console.log(links);
  // },[profile, links])

  const getCookie = (name: string): string | null => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
    return null;
  };

  const chartData = [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ];

  const chartConfig = {
    desktop: {
      label: "Desktop",
      color: "#2563eb",
    },
    mobile: {
      label: "Mobile",
      color: "#60a5fa",
    },
  } satisfies ChartConfig;

  return (
    <div className="w-full h-[88vh] flex flex-col gap-4">
      <div className="flex gap-4 w-full">
        <CardDashboard className="w-1/2">
          <h1 className="font-bold text-3xl">Profile List</h1>
          <div className="mt-3">
            <DataTableProfile columns={columnsProfile} data={profile} />
          </div>
        </CardDashboard>
        <CardDashboard className="w-1/2">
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

export default Dashboard;
