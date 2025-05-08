import { AppSidebar } from "@/components/sidebar/appSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import BreadcrumbText from "@/components/dashboard/breadcrumb";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex flex-col flex-1 bg-[#eeefef]">
        <div className="p-4 w-full h-full">
          {/* Trigger + Breadcrumb sebaris */}
          <BreadcrumbText />
          {/* Children Page */}
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
}
