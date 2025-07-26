"use client";

import { useEffect, useState } from "react";
import { CardDashboard } from "@/components/card/cardDashboard";
import { columnsLink, columnsProfile } from "@/components/table/column";
import { DataTableLink } from "@/components/table/tableLink";
import { DataTableProfile } from "@/components/table/tableProfile";
import { SkeletonAnalytic, SkeletonTable } from "../loading/skeletonLoading";

import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { useProfileStore } from "@/stores/profileStores";
import { useLinkStore } from "@/stores/linkStores";
import { toast } from "sonner";
import ProfileAnalyticUser from "../chart/profileAnalyticUser";

const DashboardComponents = () => {
  const [loading, setLoading] = useState(true);
  const { profiles, fetchAndSetProfiles } = useProfileStore();
  const { links, fetchAndSetLinks } = useLinkStore();

  useEffect(() => {
    const fetchData = async () => {
      const token = getCookie("authToken");
      if (!token) return;

      const decoded = decodeJWT(token);
      const userId = decoded?.user_id;
      if (!userId) return;

      sessionStorage.setItem("user_id", userId);

      try {
        await Promise.all([
          fetchAndSetProfiles(userId, token),
          fetchAndSetLinks(userId, token),
        ]);
      } catch (err) {
        toast.error(`Failed to fetch main data: ${err}`, {
          position: `top-right`,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="w-full h-[88vh] flex flex-col gap-4">
        <div className="flex gap-4 min-h-[48vh] w-full">
          <CardDashboard className="w-1/2 h-full">
            <h1 className="font-bold text-xl">Profile List</h1>
            <div className="mt-6">
              <SkeletonTable />
            </div>
          </CardDashboard>
          <CardDashboard className="w-1/2 h-full">
            <h1 className="font-bold text-xl">Link List</h1>
            <div className="mt-6">
              <SkeletonTable />
            </div>
          </CardDashboard>
        </div>
        <CardDashboard className="w-full h-4/5">
          <h1 className="font-bold text-xl">Profile Views</h1>
          <div className="mt-6 w-full h-[90%]">
            <SkeletonAnalytic />
          </div>
        </CardDashboard>
      </div>
    );
  }

  return (
    <div className="w-full xl:h-[88vh] flex flex-col gap-4">
      <div className="flex xl:flex-row flex-col gap-4 min-h-[48vh] w-full">
        <CardDashboard className="w-full xl:w-1/2 h-full">
          <h1 className="font-bold text-xl">Profile List</h1>
          <div className="mt-3 w-full">
            <DataTableProfile columns={columnsProfile} data={profiles ?? []} />
          </div>
        </CardDashboard>
        <CardDashboard className="w-full xl:w-1/2 h-full">
          <h1 className="font-bold text-xl">Link List</h1>
          <div className="mt-3 w-full">
            <DataTableLink columns={columnsLink} data={links ?? []} />
          </div>
        </CardDashboard>
      </div>
      <ProfileAnalyticUser />
    </div>
  );
};

export default DashboardComponents;
