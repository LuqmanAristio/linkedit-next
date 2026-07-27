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
import { Skeleton } from "@/components/ui/skeleton";
import MostClickedLink from "./mostClicked";
import type { TimeRange, GrowthData } from "@/types/admin";

const GrowthAdmin = () => {
  const [rangeProfile, setRangeProfile] = useState<TimeRange>("day");
  const [rangeLink, setRangeLink] = useState<TimeRange>("day");
  const [rangeUser, setRangeUser] = useState<TimeRange>("day");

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

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLink = async () => {
      try {
        const token = getCookie("authToken");
        if (!token) return;

        const decoded = decodeJWT(token);
        const userId = Number(decoded?.user_id);
        if (!userId) return;

        const [profileGrowth, userGrowth, linkGrowth] = await Promise.all([
          fetchProfileGrowth(token, rangeProfile),
          fetchUserGrowth(token, rangeUser),
          fetchLinkGrowth(token, rangeLink),
        ]);

        setDataProfileGrowth(profileGrowth);
        setDataUserGrowth(userGrowth);
        setDataLinkGrowth(linkGrowth);
      } catch (error) {
        console.error("❌ Error fetching link data:", error);
      } finally {
        // Without this the skeleton never clears when a request fails.
        setLoading(false);
      }
    };

    fetchLink();
  }, [rangeLink, rangeProfile, rangeUser]);

  if (loading) {
    return (
      <>
        <div className="flex h-2/5 justify-between gap-3 items-center">
          {[...Array(2)].map((_, i) => (
            <Card className="w-1/2 h-full" key={i}>
              <CardHeader>
                <CardTitle>
                  <Skeleton className="w-1/3 h-6" /> {/* Simulasi Title */}
                </CardTitle>
                <CardDescription>
                  <Skeleton className="w-2/3 h-4" />{" "}
                  {/* Simulasi Description */}
                </CardDescription>
                <CardAction>
                  <Skeleton className="w-24 h-8 rounded-md" />{" "}
                  {/* Simulasi Select */}
                </CardAction>
              </CardHeader>
              <CardContent>
                <Skeleton className="w-full h-[200px] pb-12 rounded-lg" />{" "}
                {/* Simulasi Chart */}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex h-2/5 justify-between gap-3 items-center">
          <Card className="w-3/5 h-full">
            <CardHeader>
              <CardTitle>
                <Skeleton className="w-1/4 h-6" />
              </CardTitle>
              <CardDescription>
                <Skeleton className="w-3/4 h-4" />
              </CardDescription>
              <CardAction>
                <Skeleton className="w-24 h-8 rounded-md" />
              </CardAction>
            </CardHeader>
            <CardContent>
              <Skeleton className="w-full h-[200px] pb-12 rounded-lg" />
            </CardContent>
          </Card>

          <CardDashboard className="w-2/5 h-full flex flex-col gap-6 py-6">
            <div className="w-full flex flex-col gap-4">
              <div className="flex w-full justify-between">
                <div className="flex w-1/2 flex-col gap-2">
                  <Skeleton className="w-1/3 h-6 rounded" />
                  <Skeleton className="w-1/2 h-4 rounded" />
                </div>

                <Skeleton className="w-10 h-10 rounded" />
              </div>

              <div className="flex flex-col gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex justify-between items-start">
                    <div className="flex flex-col gap-2 w-4/5">
                      <Skeleton className="w-1/5 h-4 rounded" />
                      <Skeleton className="w-2/5 h-3 rounded" />
                    </div>
                    <Skeleton className="w-5 h-4 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </CardDashboard>
        </div>
      </>
    );
  }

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
                value={rangeProfile}
                onValueChange={(val) => setRangeProfile(val as TimeRange)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Time Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Day</SelectItem>
                  <SelectItem value="month">Month</SelectItem>
                  <SelectItem value="year">Year</SelectItem>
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
                    rangeProfile === "month"
                      ? "month"
                      : rangeProfile === "week"
                        ? "week"
                        : "date"
                  }
                  tick={{
                    fontSize: 12,
                    fill: "#6b7280",
                    dx: rangeProfile === "week" ? 25 : 0,
                  }}
                  angle={-30}
                  textAnchor="end"
                  height={60}
                  axisLine={{ stroke: "#d1d5db" }}
                  tickLine={false}
                  tickFormatter={(value) => {
                    if (rangeProfile === "month") {
                      return value.slice(0, 3); // ex: Jan, Feb
                    } else if (rangeProfile === "week") {
                      return `${value}`;
                    } else if (rangeProfile === "day") {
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
                value={rangeUser}
                onValueChange={(val) => setRangeUser(val as TimeRange)}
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
                    rangeUser === "month"
                      ? "month"
                      : rangeUser === "week"
                        ? "week"
                        : "date"
                  }
                  tick={{
                    fontSize: 12,
                    fill: "#6b7280",
                    dx: rangeUser === "week" ? 25 : 0,
                  }}
                  angle={-30}
                  textAnchor="end"
                  height={60}
                  axisLine={{ stroke: "#d1d5db" }}
                  tickLine={false}
                  tickFormatter={(value) => {
                    if (rangeUser === "month") {
                      return value.slice(0, 3);
                    } else if (rangeUser === "week") {
                      return `${value}`;
                    } else if (rangeUser === "day") {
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
                value={rangeLink}
                onValueChange={(val) => setRangeLink(val as TimeRange)}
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
            <ResponsiveContainer width="100%" height={280}>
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
                    rangeLink === "month"
                      ? "month"
                      : rangeLink === "week"
                        ? "week"
                        : "date"
                  }
                  tick={{
                    fontSize: 12,
                    fill: "#6b7280",
                    dx: rangeLink === "week" ? 25 : 0,
                  }}
                  angle={-30}
                  textAnchor="end"
                  height={60}
                  axisLine={{ stroke: "#d1d5db" }}
                  tickLine={false}
                  tickFormatter={(value) => {
                    if (rangeLink === "month") {
                      return value.slice(0, 3); // ex: Jan, Feb
                    } else if (rangeLink === "week") {
                      return `${value}`;
                    } else if (rangeLink === "day") {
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
        <MostClickedLink />
      </div>
    </>
  );
};

export default GrowthAdmin;
