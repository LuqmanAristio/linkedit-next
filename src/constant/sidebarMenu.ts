import {
  ChartNoAxesCombined,
  LayoutDashboard,
  Link as IconLink,
  LucideIcon,
  Settings,
  SquareUserRound,
  Users,
} from "lucide-react";

export const sidebarMenu: Record<
  string,
  { title: string; url: string; icon: LucideIcon }[]
> = {
  client: [
    {
      title: "Overview",
      url: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "My pages",
      url: "/dashboard/profile",
      icon: SquareUserRound,
    },
    {
      title: "Analytics",
      url: "/dashboard/analytic",
      icon: ChartNoAxesCombined,
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: Settings,
    },
  ],
  admin: [
    {
      title: "Overview",
      url: "/admin",
      icon: LayoutDashboard,
    },
    {
      title: "Users",
      url: "/admin/users",
      icon: Users,
    },
    {
      title: "Links",
      url: "/admin/links",
      icon: IconLink,
    },
  ],
};
