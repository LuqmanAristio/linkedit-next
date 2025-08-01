import GrowthAdmin from "@/components/admin/dashboard/growth";
import OverviewAdmin from "@/components/admin/dashboard/overview";

export default function DashboardAdmin() {
  return (
    <div className="h-[88vh] flex flex-col gap-4">
      <OverviewAdmin />
      <GrowthAdmin />
    </div>
  );
}
