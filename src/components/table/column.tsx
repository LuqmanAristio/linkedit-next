"use client"

import { Profile } from "@/libs/api/getProfiles"
import { ColumnDef } from "@tanstack/react-table"
import { Link } from "@/libs/api/getLinks"

export const columnsProfile: ColumnDef<Profile>[] = [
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
]

export const columnsLink: ColumnDef<Link>[] = [
  {
    accessorKey: "profile_id",
    header: "ID Profile",
  },
  {
    accessorKey: "Title",
    header: "Title",
  },
  {
    accessorKey: "URL",
    header: "URL",
  },
  {
    accessorKey: "Icon",
    header: "Attached Image",
  },
  {
    accessorKey: "is_active",
    header: "Status",
  },
]
