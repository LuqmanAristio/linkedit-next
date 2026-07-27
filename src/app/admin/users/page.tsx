"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ShieldCheck, UserPlus, UserRoundX, Users } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { fetchAllUsers } from "@/api/superadmin/dashboardUser";
import { CardDashboard } from "@/components/card/cardDashboard";
import { StatCard } from "@/components/card/statCard";
import {
  SkeletonStatCards,
  SkeletonTable,
} from "@/components/loading/skeletonLoading";
import { DataTable } from "@/components/table/dataTable";
import { Badge } from "@/components/ui/badge";
import { useSession } from "@/hooks/useSession";
import { avatarUrl } from "@/lib/profileStyle";
import type { User } from "@/types/admin";

const columns: ColumnDef<User>[] = [
  {
    accessorKey: "Name",
    header: "User",
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <div className="ring-border relative size-8 shrink-0 overflow-hidden rounded-full ring-1">
          <Image
            src={avatarUrl(row.original.Avatar_user)}
            alt=""
            fill
            sizes="32px"
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium">{row.original.Name}</p>
          <p className="text-muted-foreground truncate text-xs">
            {row.original.Email}
          </p>
        </div>
      </div>
    ),
  },
  {
    accessorKey: "Role",
    header: "Role",
    cell: ({ getValue }) => (
      <Badge variant={getValue<string>() === "admin" ? "default" : "secondary"}>
        {getValue<string>()}
      </Badge>
    ),
  },
  {
    accessorKey: "Verified",
    header: "Status",
    cell: ({ row }) =>
      row.original.DeletedAt ? (
        <Badge variant="destructive">Deleted</Badge>
      ) : row.original.Verified ? (
        <Badge variant="success">Verified</Badge>
      ) : (
        <Badge variant="warning">Pending</Badge>
      ),
  },
  {
    accessorKey: "CreatedAt",
    header: "Joined",
    cell: ({ getValue }) => {
      const value = getValue<string>();
      const date = new Date(value);
      return (
        <span className="text-muted-foreground text-xs">
          {Number.isNaN(date.getTime())
            ? value
            : date.toLocaleDateString(undefined, {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
        </span>
      );
    },
  },
];

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { session, ready } = useSession();

  useEffect(() => {
    if (!ready) return;
    if (!session) {
      setLoading(false);
      return;
    }

    fetchAllUsers(session.token)
      .then(setUsers)
      .catch(() => toast.error("Could not load users"))
      .finally(() => setLoading(false));
  }, [ready, session]);

  const stats = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return {
      total: users.length,
      active: users.filter((user) => user.Verified && !user.DeletedAt).length,
      deleted: users.filter((user) => user.DeletedAt !== null).length,
      newToday: users.filter((user) => user.CreatedAt?.slice(0, 10) === today)
        .length,
    };
  }, [users]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Everyone registered on this instance.
        </p>
      </div>

      {loading ? (
        <SkeletonStatCards />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total users" value={stats.total} icon={Users} />
          <StatCard label="Verified" value={stats.active} icon={ShieldCheck} />
          <StatCard label="Deleted" value={stats.deleted} icon={UserRoundX} />
          <StatCard
            label="New today"
            value={stats.newToday}
            icon={UserPlus}
            hint="Since midnight"
          />
        </div>
      )}

      <CardDashboard title="All users">
        {loading ? (
          <SkeletonTable rows={6} />
        ) : (
          <DataTable
            columns={columns}
            data={users}
            searchKey="Name"
            searchPlaceholder="Search by name…"
            emptyMessage="No users found."
          />
        )}
      </CardDashboard>
    </div>
  );
}
