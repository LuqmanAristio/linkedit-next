"use client";

import {
  fetchLinkGrowth,
  fetchProfileGrowth,
  fetchUserGrowth,
} from "@/api/superadmin/dashboardGrowth";
import { CardDashboard } from "@/components/card/cardDashboard";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { useEffect, useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

type TimeRange = "day" | "week" | "month";

type GrowthEntry = {
  total: number;
} & (
  | { day: string; week?: never; month?: never }
  | { week: string; day?: never; month?: never }
  | { month: string; day?: never; week?: never }
);

type GrowthData = {
  range: TimeRange;
  result: GrowthEntry[];
};

const GrowthAdmin = () => {
  const [range, setRange] = useState<TimeRange>("day");
  const [dataProfileGrowth, setDataProfileGrowth] = useState<GrowthData>({
    range: "day",
    result: [],
  });
  const [dataUserGrowth, setDataUserGrowth] = useState<GrowthData>({
    range: "day",
    result: [],
  });
  const [dataLinkGrowth, setDataLinkGrowth] = useState<GrowthData>({
    range: "day",
    result: [],
  });

  useEffect(() => {
    const fetchLink = async () => {
      try {
        const token = getCookie("authToken");
        if (!token) return;

        const decoded = decodeJWT(token);
        const userId = Number(decoded?.user_id);
        if (!userId) return;

        const profileGrowth = await fetchProfileGrowth(token, range);
        if (!profileGrowth) return;
        setDataProfileGrowth(profileGrowth);

        const userGrowth = await fetchUserGrowth(token, range);
        if (!userGrowth) return;
        setDataUserGrowth(userGrowth);

        const linkGrowth = await fetchLinkGrowth(token, range);
        if (!linkGrowth) return;
        setDataLinkGrowth(linkGrowth);
      } catch (error) {
        console.error("❌ Error fetching link data:", error);
      }
    };

    fetchLink();
  }, [range]);

  return (
    <>
      <div className="flex h-2/5 justify-between gap-3 items-center">
        <Card className="w-1/2 h-full">
          <CardHeader>
            <CardTitle>Profile Growth</CardTitle>
            <CardDescription>
              Growth of new profile created by user
            </CardDescription>
            <CardAction>
              <Select
                value={range}
                onValueChange={(val) => setRange(val as TimeRange)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Time Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Day</SelectItem>
                  <SelectItem value="week">Week</SelectItem>
                  <SelectItem value="month">Month</SelectItem>
                </SelectContent>
              </Select>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={290}>
              <AreaChart
                data={dataProfileGrowth.result}
                margin={{ top: 20, right: 30, left: -20, bottom: 50 }}
              >
                <defs>
                  <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

                <XAxis
                  dataKey={
                    range === "month"
                      ? "month"
                      : range === "week"
                        ? "week"
                        : "date"
                  }
                  tick={{
                    fontSize: 12,
                    fill: "#6b7280",
                    dx: range === "week" ? 25 : 0,
                  }}
                  angle={-30}
                  textAnchor="end"
                  height={60}
                  axisLine={{ stroke: "#d1d5db" }}
                  tickLine={false}
                  tickFormatter={(value) => {
                    if (range === "month") {
                      return value.slice(0, 3); // ex: Jan, Feb
                    } else if (range === "week") {
                      return `${value}`;
                    } else if (range === "day") {
                      const date = new Date(value);
                      return date.toLocaleDateString("id-ID", {
                        day: "2-digit",
                        month: "short",
                      }); // ex: 02 Agu
                    }
                    return value;
                  }}
                />

                <YAxis
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                  axisLine={{ stroke: "#d1d5db" }}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#111827",
                    border: "none",
                    borderRadius: 8,
                  }}
                  labelStyle={{ color: "#f9fafb" }}
                  itemStyle={{ color: "#93c5fd" }}
                  cursor={{ stroke: "#3b82f6", strokeWidth: 1 }}
                />

                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#3b82f6"
                  fill="url(#colorArea)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="w-1/2 h-full">
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
            <CardDescription>Growth of new user linkedit</CardDescription>
            <CardAction>
              <Select
                value={range}
                onValueChange={(val) => setRange(val as TimeRange)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Time Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Day</SelectItem>
                  <SelectItem value="week">Week</SelectItem>
                  <SelectItem value="month">Month</SelectItem>
                </SelectContent>
              </Select>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={290}>
              <AreaChart
                data={dataUserGrowth.result}
                margin={{ top: 20, right: 30, left: -20, bottom: 50 }}
              >
                <defs>
                  <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

                <XAxis
                  dataKey={
                    range === "month"
                      ? "month"
                      : range === "week"
                        ? "week"
                        : "date"
                  }
                  tick={{
                    fontSize: 12,
                    fill: "#6b7280",
                    dx: range === "week" ? 25 : 0,
                  }}
                  angle={-30}
                  textAnchor="end"
                  height={60}
                  axisLine={{ stroke: "#d1d5db" }}
                  tickLine={false}
                  tickFormatter={(value) => {
                    if (range === "month") {
                      return value.slice(0, 3);
                    } else if (range === "week") {
                      return `${value}`;
                    } else if (range === "day") {
                      const date = new Date(value);
                      return date.toLocaleDateString("id-ID", {
                        day: "2-digit",
                        month: "short",
                      });
                    }
                    return value;
                  }}
                />

                <YAxis
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                  axisLine={{ stroke: "#d1d5db" }}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#111827",
                    border: "none",
                    borderRadius: 8,
                  }}
                  labelStyle={{ color: "#f9fafb" }}
                  itemStyle={{ color: "#93c5fd" }}
                  cursor={{ stroke: "#3b82f6", strokeWidth: 1 }}
                />

                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#3b82f6"
                  fill="url(#colorArea)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="flex h-2/5 justify-between gap-3 items-center">
        <Card className="w-3/5 h-full">
          <CardHeader>
            <CardTitle>Link Growth</CardTitle>
            <CardDescription>
              Growth of new Link created by user on profile
            </CardDescription>
            <CardAction>
              <Select
                value={range}
                onValueChange={(val) => setRange(val as TimeRange)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Time Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Day</SelectItem>
                  <SelectItem value="week">Week</SelectItem>
                  <SelectItem value="month">Month</SelectItem>
                </SelectContent>
              </Select>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={290}>
              <AreaChart
                data={dataLinkGrowth.result}
                margin={{ top: 20, right: 30, left: -20, bottom: 50 }}
              >
                <defs>
                  <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

                <XAxis
                  dataKey={
                    range === "month"
                      ? "month"
                      : range === "week"
                        ? "week"
                        : "date"
                  }
                  tick={{
                    fontSize: 12,
                    fill: "#6b7280",
                    dx: range === "week" ? 25 : 0,
                  }}
                  angle={-30}
                  textAnchor="end"
                  height={60}
                  axisLine={{ stroke: "#d1d5db" }}
                  tickLine={false}
                  tickFormatter={(value) => {
                    if (range === "month") {
                      return value.slice(0, 3); // ex: Jan, Feb
                    } else if (range === "week") {
                      return `${value}`;
                    } else if (range === "day") {
                      const date = new Date(value);
                      return date.toLocaleDateString("id-ID", {
                        day: "2-digit",
                        month: "short",
                      }); // ex: 02 Agu
                    }
                    return value;
                  }}
                />

                <YAxis
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                  axisLine={{ stroke: "#d1d5db" }}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#111827",
                    border: "none",
                    borderRadius: 8,
                  }}
                  labelStyle={{ color: "#f9fafb" }}
                  itemStyle={{ color: "#93c5fd" }}
                  cursor={{ stroke: "#3b82f6", strokeWidth: 1 }}
                />

                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#3b82f6"
                  fill="url(#colorArea)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <CardDashboard className="w-2/5 h-full">
          <span className="font-normal text-base">Most Clicked Link</span>
        </CardDashboard>
      </div>
    </>
  );
};

export default GrowthAdmin;
