"use client";

import { ColumnDef } from "@tanstack/react-table";
import { EyeOff, Link2, MousePointerClick } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { fetchMostClickedLink } from "@/api/superadmin/dashboardGrowth";
import {
  fetchActiveLinks,
  fetchInactiveLinks,
  fetchTotalLinkClicked,
} from "@/api/superadmin/dashboardLink";
import { CardDashboard } from "@/components/card/cardDashboard";
import { StatCard } from "@/components/card/statCard";
import {
  SkeletonStatCards,
  SkeletonTable,
} from "@/components/loading/skeletonLoading";
import { DataTable } from "@/components/table/dataTable";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSession } from "@/hooks/useSession";
import type { MostClick, TimeRange } from "@/types/admin";

const columns: ColumnDef<MostClick>[] = [
  {
    accessorKey: "title",
    header: "Link",
    cell: ({ getValue }) => (
      <span className="font-medium">{getValue<string>() || "Untitled"}</span>
    ),
  },
  {
    accessorKey: "profile",
    header: "Page",
    cell: ({ getValue }) => (
      <span className="text-muted-foreground font-mono text-xs">
        @{getValue<string>()}
      </span>
    ),
  },
  {
    accessorKey: "total",
    header: "Clicks",
    cell: ({ getValue }) => (
      <Badge variant="brand" className="tabular-nums">
        {getValue<number>().toLocaleString()}
      </Badge>
    ),
  },
];

interface Totals {
  active: number;
  inactive: number;
  clicks: number;
}

export default function AdminLinks() {
  const { session, ready } = useSession();
  const [totals, setTotals] = useState<Totals | null>(null);
  const [range, setRange] = useState<TimeRange>("week");
  const [mostClicked, setMostClicked] = useState<MostClick[]>([]);
  const [loadingTable, setLoadingTable] = useState(true);

  useEffect(() => {
    if (!ready || !session) return;

    Promise.all([
      fetchActiveLinks(session.token),
      fetchInactiveLinks(session.token),
      fetchTotalLinkClicked(session.token),
    ])
      .then(([active, inactive, clicks]) =>
        setTotals({
          active: active.active_links_count ?? 0,
          inactive: inactive.inactive_links_count ?? 0,
          clicks: clicks.total ?? 0,
        })
      )
      .catch(() => toast.error("Could not load link stats"));
  }, [ready, session]);

  useEffect(() => {
    if (!ready || !session) return;

    setLoadingTable(true);
    fetchMostClickedLink(session.token, range)
      .then((data) => setMostClicked(data?.data ?? []))
      .catch(() => setMostClicked([]))
      .finally(() => setLoadingTable(false));
  }, [ready, session, range]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Links</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Link volume and what people click across every page.
        </p>
      </div>

      {!totals ? (
        <SkeletonStatCards count={3} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Active links" value={totals.active} icon={Link2} />
          <StatCard
            label="Hidden links"
            value={totals.inactive}
            icon={EyeOff}
          />
          <StatCard
            label="Total clicks"
            value={totals.clicks}
            icon={MousePointerClick}
            hint="All time"
          />
        </div>
      )}

      <CardDashboard
        title="Most clicked"
        description="Ranked by clicks in the selected period."
        action={
          <Select
            value={range}
            onValueChange={(value) => setRange(value as TimeRange)}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Today</SelectItem>
              <SelectItem value="week">This week</SelectItem>
              <SelectItem value="month">This month</SelectItem>
            </SelectContent>
          </Select>
        }
      >
        {loadingTable ? (
          <SkeletonTable rows={5} />
        ) : (
          <DataTable
            columns={columns}
            data={mostClicked}
            searchKey="title"
            searchPlaceholder="Search links…"
            emptyMessage="No clicks recorded in this period."
          />
        )}
      </CardDashboard>
    </div>
  );
}
