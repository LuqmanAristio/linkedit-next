"use client";

import { CardDashboard } from "@/components/card/cardDashboard";
import LinkClickChart from "@/components/chart/linkClickChart";
import ProfileClickChart from "@/components/chart/profileClickChart";
import { SkeletonTable } from "@/components/loading/skeletonLoading";
import { columnsLink, columnsProfile } from "@/components/table/column";
import { DataTableLink } from "@/components/table/tableLink";
import { DataTableProfile } from "@/components/table/tableProfile";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { useLinkStore } from "@/stores/linkStores";
import { useProfileStore } from "@/stores/profileStores";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function Analytic() {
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

  if (true) return notFound();

  if (loading) {
    return (
      <div className="w-full h-[88vh] flex flex-col gap-4">
        <div className="w-full flex gap-4">
          <CardDashboard className="w-1/2">
            <h4 className="font-bold">Profile Click</h4>
            <div className="mt-6">
              <SkeletonTable />
            </div>
          </CardDashboard>
          <CardDashboard className="w-1/2">
            <h4 className="font-bold">Link Click</h4>
            <div className="mt-6">
              <SkeletonTable />
            </div>
          </CardDashboard>
        </div>
        <div className="w-full flex gap-4">
          <CardDashboard className="w-1/2"></CardDashboard>
          <CardDashboard className="w-1/2"></CardDashboard>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[88vh] flex flex-col gap-4">
      <div className="w-full flex gap-4">
        <CardDashboard className="w-1/2">
          <h4 className="font-bold">Profile Click</h4>
          <div className="mt-3">
            <DataTableProfile
              columns={columnsProfile}
              data={profiles}
              analytic={true}
            />
          </div>
        </CardDashboard>
        <CardDashboard className="w-1/2">
          <h4 className="font-bold">Link Click</h4>
          <div className="mt-3">
            <DataTableLink columns={columnsLink} data={links} analytic={true} />
          </div>
        </CardDashboard>
      </div>
      <div className="w-full flex gap-4">
        <CardDashboard className="w-1/2 h-11/12">
          <h4 className="font-bold">Profile Click Chart</h4>
          <ProfileClickChart />
        </CardDashboard>
        <CardDashboard className="w-1/2 h-11/12">
          <h4 className="font-bold">Link Click Chart</h4>
          <LinkClickChart />
        </CardDashboard>
      </div>
    </div>
  );
}
