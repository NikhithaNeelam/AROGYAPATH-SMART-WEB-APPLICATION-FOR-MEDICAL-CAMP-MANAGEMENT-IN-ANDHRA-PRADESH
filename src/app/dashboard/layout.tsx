import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import DashboardNav from "@/components/dashboard/dashboard-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-[calc(100vh-4rem)]">
        <Sidebar>
          <DashboardNav />
        </Sidebar>
        <SidebarInset>
          <div className="p-4 lg:p-6">
            <div className="md:hidden mb-4 flex items-center justify-between">
                <p className="text-lg font-semibold">Dashboard Menu</p>
                <SidebarTrigger />
            </div>
            {children}
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
