"use client";

import {
  fetchActiveLinks,
  fetchInactiveLinks,
  fetchTotalLinkClicked,
} from "@/api/superadmin/dashboardLink";
import { fetchActiveProfiles } from "@/api/superadmin/dashboardProfile";
import {
  fetchActiveUsers,
  fetchInactiveUsers,
} from "@/api/superadmin/dashboardUser";
import { CardDashboard } from "@/components/card/cardDashboard";
import { Skeleton } from "@/components/ui/skeleton";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { Users, ExternalLink, Link, ChartSpline } from "lucide-react";
import { useEffect, useState } from "react";

const OverviewAdmin = () => {
  const [activeLinkCount, setActiveLinkCount] = useState<number>(0);
  const [inactiveLinkCount, setInactiveLinkCount] = useState<number>(0);
  const [activeUserCount, setActiveUserCount] = useState<number>(0);
  const [inactiveUserCount, setInactiveUserCount] = useState<number>(0);
  const [activeProfileCount, setActiveProfileCount] = useState<number>(0);
  const [totalClickLinkCount, setTotalClickLinkCount] = useState<number>(0);

  const [loading, setLoading] = useState(true);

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
        const totalClickLink = await fetchTotalLinkClicked(token);

        setActiveLinkCount(activeRes.active_links_count);
        setInactiveLinkCount(inactiveRes.inactive_links_count);
        setActiveUserCount(activeUser.active_users_count);
        setInactiveUserCount(inactiveUser.inactive_users_count);
        setActiveProfileCount(activeProfile.active_profiles_count);
        setTotalClickLinkCount(totalClickLink.total);

        setLoading(false);
      } catch (error) {
        console.error("❌ Error fetching link data:", error);
      }
    };

    fetchLink();
  }, []);

  if (loading) {
    return (
      <div className="flex h-34 justify-between gap-3 items-center">
        {Array.from({ length: 4 }).map((_, i) => (
          <CardDashboard key={i} className="w-1/4 h-full flex-row">
            <div className="w-3/4 flex gap-3 flex-col justify-center items-start">
              <Skeleton className="h-6 w-3/4" /> {/* Title (match text-lg) */}
              <Skeleton className="h-9 w-1/2" /> {/* Count (match text-3xl) */}
            </div>
            <div className="w-1/4 flex items-center justify-center">
              <Skeleton className="h-[30px] w-[30px] rounded-full" />{" "}
              {/* Icon (30px) */}
            </div>
          </CardDashboard>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-34 justify-between gap-3 items-center">
      <CardDashboard className="w-1/4 h-full flex-row">
        <div className="w-3/4 flex gap-3 flex-col justify-center items-start">
          <span className="font-normal text-lg">Active & Inactive Users</span>
          <h2 className="font-bold text-3xl">
            {activeUserCount - 1 || 0} <span className="font-normal">&</span>{" "}
            {inactiveUserCount || 0}
          </h2>
        </div>
        <div className="w-1/4 flex items-center justify-center">
          <Users size={30} />
        </div>
      </CardDashboard>
      <CardDashboard className="w-1/4 h-full flex-row">
        <div className="w-3/4 flex gap-3 flex-col justify-center items-start">
          <span className="font-normal text-lg">Active Profiles</span>
          <h2 className="font-bold text-3xl">{activeProfileCount}</h2>
        </div>
        <div className="w-1/4 flex items-center justify-center">
          <ExternalLink size={30} />
        </div>
      </CardDashboard>
      <CardDashboard className="w-1/4 h-full flex-row">
        <div className="w-3/4 flex gap-3 flex-col justify-center items-start">
          <span className="font-normal text-lg">Active & Inactive Links</span>
          <h2 className="font-bold text-3xl">
            {activeLinkCount} <span className="font-normal">&</span>{" "}
            {inactiveLinkCount}
          </h2>
        </div>
        <div className="w-1/4 flex items-center justify-center">
          <Link size={30} />
        </div>
      </CardDashboard>
      <CardDashboard className="w-1/4 h-full flex-row">
        <div className="w-3/4 flex gap-3 flex-col justify-center items-start">
          <span className="font-normal text-lg">Link Clicked</span>
          <h2 className="font-bold text-3xl">{totalClickLinkCount || 0}</h2>
        </div>
        <div className="w-1/4 flex items-center justify-center">
          <ChartSpline size={30} />
        </div>
      </CardDashboard>
    </div>
  );
};

export default OverviewAdmin;
