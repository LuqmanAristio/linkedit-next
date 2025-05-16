import { CardDashboard } from "@/components/card/cardDashboard";
import { Users, ExternalLink, Link, ChartSpline } from "lucide-react";

export default function DashboardAdmin() {
  return (
    <div className="h-[88vh] flex flex-col gap-4">
      <div className="flex h-1/5 justify-between gap-3 items-center">
        <CardDashboard className="w-1/4 h-full flex-row">
          <div className="w-3/4 flex gap-3 flex-col justify-center items-start">
            <span className="font-normal text-lg">Active Users</span>
            <h2 className="font-bold text-5xl">0</h2>
          </div>
          <div className="w-1/4 flex items-center justify-center">
            <Users size={40} />
          </div>
        </CardDashboard>
        <CardDashboard className="w-1/4 h-full flex-row">
          <div className="w-3/4 flex gap-3 flex-col justify-center items-start">
            <span className="font-normal text-lg">Active Profiles</span>
            <h2 className="font-bold text-5xl">0</h2>
          </div>
          <div className="w-1/4 flex items-center justify-center">
            <ExternalLink size={40} />
          </div>
        </CardDashboard>
        <CardDashboard className="w-1/4 h-full flex-row">
          <div className="w-3/4 flex gap-3 flex-col justify-center items-start">
            <span className="font-normal text-lg">Active Links</span>
            <h2 className="font-bold text-5xl">0</h2>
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
        <CardDashboard className="w-3/5 h-full">
          <span className="font-normal text-lg">Profiles Growth</span>
        </CardDashboard>
        <CardDashboard className="w-2/5 h-full">
          <span className="font-normal text-lg">Country Growth</span>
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
