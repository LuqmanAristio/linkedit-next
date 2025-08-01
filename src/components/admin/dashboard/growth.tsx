"use client";

import { fetchProfileGrowth } from "@/api/superadmin/dashboardLink";
import { CardDashboard } from "@/components/card/cardDashboard";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { useEffect, useState } from "react";

const GrowthAdmin = () => {
//   const [activeLinkCount, setActiveLinkCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLink = async () => {
      try {
        const token = getCookie("authToken");
        if (!token) return;

        const decoded = decodeJWT(token);
        const userId = Number(decoded?.user_id);
        if (!userId) return;

        const profileGrowth = await fetchProfileGrowth(token);

        console.log("Profile Growth Data:", profileGrowth);

        setLoading(false);
      } catch (error) {
        console.error("❌ Error fetching link data:", error);
      }
    };

    fetchLink();
  }, []);

  return (
    <>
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
          <span className="font-normal text-lg">Most Clicked Link</span>
        </CardDashboard>
      </div>
    </>
  );
};

export default GrowthAdmin;
