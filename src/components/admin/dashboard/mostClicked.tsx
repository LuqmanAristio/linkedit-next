import { fetchMostClickedLink } from "@/api/superadmin/dashboardGrowth";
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
import { Skeleton } from "@/components/ui/skeleton";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { useEffect, useState } from "react";
import type { MostClickData, TimeRange } from "@/types/admin";

const MostClickedLink = () => {
  const [mostClicked, setMostClicked] = useState<MostClickData>({
    range: "day",
    data: [],
  });
  const [range, setRange] = useState<TimeRange>("day");

  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = getCookie("authToken");
        if (!token) return;

        const decoded = decodeJWT(token);
        const userId = Number(decoded?.user_id);
        if (!userId) return;

        const mostClickedData = await fetchMostClickedLink(token, range);
        if (!mostClickedData) return;
        setMostClicked(mostClickedData);
      } catch (error) {
        console.error("❌ Error fetching data most clicked link:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [range]);

  return (
    <Card className="w-2/5 h-full">
      <CardHeader>
        <CardTitle>Most Clicked Link</CardTitle>
        <CardDescription>Top clicked link by user</CardDescription>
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
        {loading
          ? Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-1 border-b last:border-none"
              >
                <div className="flex flex-col gap-1">
                  <Skeleton className="w-24 h-4" />
                  <Skeleton className="w-36 h-3" />
                </div>
                <Skeleton className="w-6 h-4" />
              </div>
            ))
          : mostClicked.data.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-1 border-b last:border-none"
              >
                <div className="flex flex-col">
                  <span className="font-semibold text-md">{item.title}</span>
                  <span className="text-sm text-muted-foreground">
                    {process.env.NEXT_PUBLIC_HOST_URL}/{item.profile}
                  </span>
                </div>
                <span className="font-medium text-lg">{item.total}</span>
              </div>
            ))}
      </CardContent>
    </Card>
  );
};

export default MostClickedLink;
