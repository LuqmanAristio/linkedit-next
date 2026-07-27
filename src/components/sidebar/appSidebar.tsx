"use client";

import { LogOut, MoreHorizontal, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { fetchUser } from "@/api/admin/useUser";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { sidebarMenu } from "@/constant/sidebarMenu";
import { useSession } from "@/hooks/useSession";
import { avatarUrl } from "@/lib/profileStyle";
import { cn } from "@/lib/utils";
import { useLinkStore } from "@/stores/linkStores";
import { useProfileStore } from "@/stores/profileStores";
import { useUserStore } from "@/stores/userStores";

const appName = process.env.NEXT_PUBLIC_NAME || "Linkedit";

export function AppSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const { session } = useSession();
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    if (!session) return;
    // fetchUser writes straight into the store, which other pages read from.
    fetchUser(session.userId, session.token).catch(() => {});
  }, [session]);

  const role = user?.role ?? session?.role ?? "client";
  const menu = sidebarMenu[role] ?? sidebarMenu.client;

  const handleSignOut = () => {
    sessionStorage.removeItem("user_id");
    useUserStore.getState().clearUser();
    useLinkStore.getState().resetLinks();
    useProfileStore.getState().resetProfiles();
    document.cookie =
      "authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    router.push("/auth/login");
  };

  const initials = (user?.name ?? "")
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="pt-3 pb-1">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="hover:text-foreground h-9 gap-3 hover:bg-transparent active:bg-transparent"
            >
              <Link href={role === "admin" ? "/admin" : "/dashboard"}>
                {/* A plain letterform rather than a filled tile — the wordmark
                    carries the brand, the mark just holds the icon column. */}
                <span className="text-brand w-4 shrink-0 text-center text-lg leading-none font-bold">
                  {appName.charAt(0).toLowerCase()}
                </span>
                <span className="grid flex-1 text-left">
                  <span className="truncate text-sm lowercase">
                    <span className="font-semibold tracking-tight">
                      {appName}
                    </span>
                    <span className="text-brand">.</span>
                  </span>
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground/70 h-6 px-2 text-[10px] font-medium tracking-[0.18em] uppercase">
            {role === "admin" ? "Console" : "Workspace"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menu.map((item) => {
                // Exact match for the root entry, prefix match for the rest.
                const isRoot =
                  item.url === "/dashboard" || item.url === "/admin";
                const active = isRoot
                  ? pathname === item.url
                  : pathname.startsWith(item.url);

                return (
                  <SidebarMenuItem key={item.title}>
                    {/* The active marker is a rail against the sidebar edge,
                        which is why it sits outside the row's own padding. */}
                    {active && (
                      <span
                        aria-hidden
                        className="bg-brand absolute top-1/2 -left-2 h-5 w-[2px] -translate-y-1/2 rounded-r-full"
                      />
                    )}
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={item.title}
                      className={cn(
                        "h-9 gap-3 font-normal",
                        "[&>svg]:text-muted-foreground [&>svg]:transition-colors",
                        "hover:text-foreground hover:bg-sidebar-accent/50 hover:[&>svg]:text-foreground",
                        // No filled pill on the active row; colour does the work.
                        "data-[active=true]:bg-transparent data-[active=true]:font-medium data-[active=true]:text-foreground",
                        "data-[active=true]:[&>svg]:text-brand"
                      )}
                    >
                      <Link href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-sidebar-border border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="hover:bg-sidebar-accent/50 data-[state=open]:bg-sidebar-accent/50 h-9 gap-3 group-data-[collapsible=icon]:p-1.5!">
                  <Avatar className="size-5 shrink-0">
                    <AvatarImage
                      src={avatarUrl(user?.avatar)}
                      alt={user?.name ?? "Account"}
                    />
                    <AvatarFallback className="text-[10px]">
                      {initials || "··"}
                    </AvatarFallback>
                  </Avatar>
                  {/* One line only — the email lives in the menu below. */}
                  <span className="flex-1 truncate text-left text-sm font-normal">
                    {user?.name ?? "Loading…"}
                  </span>
                  <MoreHorizontal className="text-muted-foreground ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>

              <DropdownMenuContent side="top" align="end" className="min-w-56">
                <DropdownMenuLabel className="text-muted-foreground text-xs font-normal">
                  {user?.email ?? "Signed in"}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings">
                    <Settings className="size-4" />
                    Account settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleSignOut}
                  variant="destructive"
                >
                  <LogOut className="size-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
