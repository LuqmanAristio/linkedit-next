import GrowthAdmin from "@/components/admin/dashboard/growth";
import OverviewAdmin from "@/components/admin/dashboard/overview";

export default function DashboardAdmin() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Platform overview</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Users, pages and links across the whole instance.
        </p>
      </div>

      <OverviewAdmin />
      <GrowthAdmin />
    </div>
  );
}
