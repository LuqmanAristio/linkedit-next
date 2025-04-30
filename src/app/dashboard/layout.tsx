import { AppSidebar } from "@/components/sidebar/appSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbPage } from "@/components/ui/breadcrumb";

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
          <div className="flex items-center gap-2 mb-4">
            <SidebarTrigger /> |
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage>Home</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Children Page */}
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
}
