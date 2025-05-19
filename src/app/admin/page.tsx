"use client"

import {
  fetchActiveLinks,
  fetchInactiveLinks,
} from "@/api/superadmin/dashboardLink";
import { fetchActiveProfiles } from "@/api/superadmin/dashboardProfile";
import { fetchActiveUsers, fetchInactiveUsers } from "@/api/superadmin/dashboardUser";
import { CardDashboard } from "@/components/card/cardDashboard";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { Users, ExternalLink, Link, ChartSpline } from "lucide-react";
import { useEffect, useState } from "react";

export default function DashboardAdmin() {
  const [activeLinkCount, setActiveLinkCount] = useState<number>(0);
  const [inactiveLinkCount, setInactiveLinkCount] = useState<number>(0);
  const [activeUserCount, setActiveUserCount] = useState<number>(0);
  const [inactiveUserCount, setInactiveUserCount] = useState<number>(0);
  const [activeProfileCount, setActiveProfileCount] = useState<number>(0);

  useEffect(() => {
    const fetchLink = async () => {
      try {
        const token = getCookie("authToken");
        if (!token) return;

        const decoded = decodeJWT(token);
        const userId = Number(decoded?.user_id);
        if (!userId) return;

        const activeRes = await fetchActiveLinks(token);
        const inactiveRes = await fetchInactiveLinks(token);

        const activeUser = await fetchActiveUsers(token);
        const inactiveUser = await fetchInactiveUsers(token);

        const activeProfile = await fetchActiveProfiles(token);

        setActiveLinkCount(activeRes.active_links_count);
        setInactiveLinkCount(inactiveRes.inactive_links_count);
        setActiveUserCount(activeUser.active_users_count);
        setInactiveUserCount(inactiveUser.inactive_users_count);
        setActiveProfileCount(activeProfile.active_profiles_count)
      } catch (error) {
        console.error("❌ Error fetching link data:", error);
      }
    };

    fetchLink();
  }, []);

  return (
    <div className="h-[88vh] flex flex-col gap-4">
      <div className="flex h-1/5 justify-between gap-3 items-center">
        <CardDashboard className="w-1/4 h-full flex-row">
          <div className="w-3/4 flex gap-3 flex-col justify-center items-start">
            <span className="font-normal text-lg">Active & Inactive Users</span>
            <h2 className="font-bold text-5xl">{activeUserCount} <span className="font-normal">|</span> {inactiveUserCount}</h2>
          </div>
          <div className="w-1/4 flex items-center justify-center">
            <Users size={40} />
          </div>
        </CardDashboard>
        <CardDashboard className="w-1/4 h-full flex-row">
          <div className="w-3/4 flex gap-3 flex-col justify-center items-start">
            <span className="font-normal text-lg">Active Profiles</span>
            <h2 className="font-bold text-5xl">{activeProfileCount}</h2>
          </div>
          <div className="w-1/4 flex items-center justify-center">
            <ExternalLink size={40} />
          </div>
        </CardDashboard>
        <CardDashboard className="w-1/4 h-full flex-row">
          <div className="w-3/4 flex gap-3 flex-col justify-center items-start">
            <span className="font-normal text-lg">Active & Inactive Links</span>
            <h2 className="font-bold text-5xl">{activeLinkCount} <span className="font-normal">|</span> {inactiveLinkCount}</h2>
          </div>
          <div className="w-1/4 flex items-center justify-center">
            <Link size={40} />
          </div>
        </CardDashboard>
        <CardDashboard className="w-1/4 h-full flex-row">
          <div className="w-3/4 flex gap-3 flex-col justify-center items-start">
            <span className="font-normal text-lg">Revenue</span>
            <h2 className="font-bold text-5xl">0</h2>
          </div>
          <div className="w-1/4 flex items-center justify-center">
            <ChartSpline size={40} />
          </div>
        </CardDashboard>
      </div>
      <div className="flex h-2/5 justify-between gap-3 items-center">
        <CardDashboard className="w-1/2 h-full">
          <span className="font-normal text-lg">Profiles Growth</span>
        </CardDashboard>
        <CardDashboard className="w-1/2 h-full">
          <span className="font-normal text-lg">User Growth</span>
        </CardDashboard>
      </div>
      <div className="flex h-2/5 justify-between gap-3 items-center">
        <CardDashboard className="w-3/5 h-full">
          <span className="font-normal text-lg">Links Growth</span>
        </CardDashboard>
        <CardDashboard className="w-2/5 h-full">
          <span className="font-normal text-lg">Most Link</span>
        </CardDashboard>
      </div>
    </div>
  );
}
