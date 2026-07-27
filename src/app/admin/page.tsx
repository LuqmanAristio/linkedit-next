import { PageHeader } from "@/components/dashboard/pageHeader";
import GrowthAdmin from "@/components/admin/dashboard/growth";
import OverviewAdmin from "@/components/admin/dashboard/overview";

export default function DashboardAdmin() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Platform overview"
        description="Users, pages and links across the whole instance."
      />

      <OverviewAdmin />
      <GrowthAdmin />
    </div>
  );
}
