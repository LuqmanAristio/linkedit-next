"use client";
import { ChevronUp } from "lucide-react";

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
import { sidebarMenu } from "@/constant/sidebarMenu";
import { useLinkStore } from "@/stores/linkStores";
import { useProfileStore } from "@/stores/profileStores";
import { useUserStore } from "@/stores/userStores";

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
    useUserStore.getState().clearUser();
    useLinkStore.getState().resetLinks();
    useProfileStore.getState().resetProfiles();
    document.cookie =
      "authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    route.push("/auth/login");
  };

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-2xl mt-3">
            Linkedit {user.role === "admin" ? "Admin" : ""}
          </SidebarGroupLabel>
          <SidebarGroupContent className="mt-6">
            <SidebarMenu className="py-6">
              {sidebarMenu[user.role]?.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link
                      href={item.url}
                      className="flex items-center pr-4 pl-4 py-6 transition-colors group"
                    >
                      <item.icon className="w-7 h-7" />
                      <span className="text-base">{item.title}</span>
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
                      src={
                        user.avatar == null || user.avatar == ""
                          ? `/images/profil.jpeg`
                          : process.env.NEXT_PUBLIC_BACKEND_API_URL +
                            "/" +
                            user.avatar
                      }
                      alt="@shadcn"
                      loading="lazy"
                    />

                    <AvatarFallback>XY</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-bold text-[0.8rem]">
                      {user.name.length > 15
                        ? `${user.name.slice(0, 15)}...`
                        : user.name}
                    </span>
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
