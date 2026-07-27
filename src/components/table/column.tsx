"use client";

import { Profile } from "@/api/admin/getProfiles";
import { ColumnDef } from "@tanstack/react-table";
import { Link as LinkType } from "@/api/admin/getLinks";
import Link from "next/link";

export const columnsProfile: ColumnDef<Profile>[] = [
  {
    accessorKey: "id",
    header: "ID Profile",
  },
  {
    accessorKey: "slug",
    header: "Slug",
  },
  {
    accessorKey: "bio",
    header: "Bio",
  },
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey: "total_link",
    header: "Link Total",
  },
  {
    accessorKey: "profile_view_count",
    header: "View",
    cell: ({ getValue }) => {
      const count = getValue<number>();
      return (
        <span className={`text-white rounded-md px-2 py-1 bg-green-700`}>
          {count} times
        </span>
      );
    },
  },
];

export const columnsLink: ColumnDef<LinkType>[] = [
  {
    accessorKey: "profile_id",
    header: "ID Profile",
  },
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey: "url",
    header: "URL",
    cell: ({ row }) => {
      const url = row.getValue("url") as string;
      if (!url) {
        return <span className="text-gray-500">No URL</span>;
      }
      return (
        <Link
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          Open
        </Link>
      );
    },
  },
  {
    accessorKey: "icon",
    header: "Attached Image",
    cell: ({ row }) => {
      const icon = row.getValue("icon") as string;
      if (!icon) {
        return <span className="text-gray-500">No Image</span>;
      }
      return (
        <Link
          href={process.env.NEXT_PUBLIC_BACKEND_API_URL + `/` + icon}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          Open
        </Link>
      );
    },
  },
  {
    accessorKey: "is_active",
    header: "Status",
    cell: ({ row }) => {
      const isActive = row.getValue("is_active");
      return (
        <span
          className={`text-white rounded-md px-2 py-1 ${
            isActive ? "bg-green-700" : "bg-red-700"
          }`}
        >
          {isActive ? "Active" : "Inactive"}
        </span>
      );
    },
  },
  {
    accessorKey: "total_click",
    header: "Total Click",
    cell: ({ getValue }) => {
      const count = getValue<number>();
      return (
        <span className={`text-white rounded-md px-2 py-1 bg-green-700`}>
          {count} clicks
        </span>
      );
    },
  },
];
