
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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

const allMenuItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    roles: ["Panchayat Member", "Hospital/NGO"],
  },
  {
    href: "/dashboard/camps",
    label: "Camps",
    icon: HeartPulse,
    roles: ["Panchayat Member", "Hospital/NGO"],
  },
  {
    href: "/dashboard/schedule",
    label: "Schedule Camp",
    icon: CalendarPlus,
    roles: ["Panchayat Member"], // Only panchayat members can schedule
  },
  {
    href: "/dashboard/feedback",
    label: "Feedback Analysis",
    icon: MessageSquareQuote,
    roles: ["Hospital/NGO"], // Only hospitals/NGOs analyze feedback
  },
];

export default function DashboardNav() {
  const pathname = usePathname();
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    setUserRole(role);
  }, [pathname]);

  const menuItems = allMenuItems.filter(item => 
    !userRole || item.roles.includes(userRole)
  );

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
          {menuItems.map((item) => (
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
