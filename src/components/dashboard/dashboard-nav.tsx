"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  HeartPulse,
  CalendarPlus,
  MessageSquareQuote,
  HeartPulseIcon,
} from "lucide-react";
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useUser } from "@/firebase";

const menuItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/dashboard/camps",
    label: "Camps",
    icon: HeartPulse,
  },
  {
    href: "/dashboard/schedule",
    label: "Schedule Camp",
    icon: CalendarPlus,
  },
  {
    href: "/dashboard/feedback",
    label: "Feedback Analysis",
    icon: MessageSquareQuote,
  },
];

export default function DashboardNav() {
  const pathname = usePathname();
  const { userData } = useUser();

  const filteredMenuItems = menuItems.filter(item => {
    if (userData?.role === "Panchayat Member") {
        return item.href !== "/dashboard/schedule" && item.href !== "/dashboard/feedback";
    }
    return true;
  });

  return (
    <>
      <SidebarHeader className="flex items-center justify-between md:hidden">
         <Link href="/" className="flex items-center gap-2">
          <HeartPulseIcon className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tight text-primary font-headline">
            ArogyaPath
          </span>
        </Link>
        <SidebarTrigger />
      </SidebarHeader>
       <SidebarHeader className="hidden md:flex items-center gap-2">
         <HeartPulseIcon className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tight text-primary font-headline">
            ArogyaPath
          </span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {filteredMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} className="w-full">
                <SidebarMenuButton
                  isActive={
                    item.href === "/dashboard"
                      ? pathname === item.href
                      : pathname.startsWith(item.href)
                  }
                  className="w-full"
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
