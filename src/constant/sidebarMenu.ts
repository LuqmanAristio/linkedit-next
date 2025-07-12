import { Home, Inbox, Settings, ChartNoAxesCombined, Users, Link as IconLink } from "lucide-react";
import { LucideIcon } from "lucide-react";

export const sidebarMenu: Record<string, { title: string; url: string; icon: LucideIcon }[]> = {
  client: [
    {
      title: "Home",
      url: "/dashboard",
      icon: Home,
    },
    {
      title: "Profile",
      url: "/dashboard/profile",
      icon: Inbox,
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: Settings,
    },
    // {
    //   title: "Analytic",
    //   url: "/dashboard/analytic",
    //   icon: ChartNoAxesCombined,
    // },
  ],
  admin: [
    {
      title: "Home",
      url: "/admin",
      icon: Home,
    },
    {
      title: "User",
      url: "/admin/users",
      icon: Users,
    },
    {
      title: "Link",
      url: "/admin/links",
      icon: IconLink,
    },
    {
      title: "Analytics",
      url: "/admin/analytics",
      icon: ChartNoAxesCombined,
    },
  ],
};
