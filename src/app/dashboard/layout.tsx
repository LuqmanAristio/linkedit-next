import { AppSidebar } from "@/components/sidebar/appSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex flex-col flex-1 bg-[#eeefef]">
        <div className="p-4">
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
}
