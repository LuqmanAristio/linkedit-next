"use client"

import { Profile } from "@/libs/api/getProfiles"
import { ColumnDef } from "@tanstack/react-table"

export const columns: ColumnDef<Profile>[] = [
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
