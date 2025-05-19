"use client"
import { ChevronUp, Home, Inbox, Settings, ChartNoAxesCombined, Users, Link as IconLink } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";

import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect, useState } from "react";
import { decodeJWT } from "@/helper/decrypt";
import { fetchUser, User } from "@/api/admin/useUser";
import { getCookie } from "@/helper/getCookie";
import { useRouter } from "next/navigation";
import Link from "next/link";


// Menu items.
const items = [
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
  {
    title: "Analytic",
    url: "/dashboard/analytic",
    icon: ChartNoAxesCombined,
  },
];

const adminItems = [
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
];

export function AppSidebar() {

  const route = useRouter();

  const [user, setUser] = useState<User>({
    name: "Loading...",
    email: "",
    avatar: "",
    role: "",
  });

  useEffect(() => {
    const token = getCookie("authToken");
    if (!token) return;
  
    const decoded = decodeJWT(token);
    const userId = decoded?.user_id;
  
    if (userId) {
      fetchUser(userId, token)
        .then(setUser)
        .catch((err) => console.error("Failed to load user:", err));
    }
  }, []);

  const handleSignOut = () => {
    sessionStorage.removeItem("user_id");
    document.cookie = "authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    route.push("/auth/login");
  };

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xl mt-3">
            Linkedit {user.role === "admin" ? "Admin" : ""}
          </SidebarGroupLabel>
          <SidebarGroupContent className="mt-6">
            <SidebarMenu>
              {user.role === "client" && items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              {user.role === "admin" && adminItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger className="mb-2 rounded-md" asChild>
                <SidebarMenuButton className="py-6 px-2 border-1">
                  <Avatar>
                    <AvatarImage
                      src={process.env.NEXT_PUBLIC_BACKEND_API_URL + "/" + user.avatar}
                      alt="@shadcn"
                      loading="lazy"
                    />
                    
                    <AvatarFallback>XY</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-bold text-[0.8rem]">{user.name}</span>
                    <span className="text-[0.6rem]">{user.email}</span>
                  </div>
                  <ChevronUp className="ml-auto" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                className="w-[--radix-popper-anchor-width]"
              >
                <DropdownMenuItem onClick={handleSignOut}>
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
