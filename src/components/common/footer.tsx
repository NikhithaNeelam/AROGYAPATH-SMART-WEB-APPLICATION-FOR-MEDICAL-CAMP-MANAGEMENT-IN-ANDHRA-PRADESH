"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Stethoscope, Map, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/map", label: "Camps", icon: Stethoscope },
  { href: "/map", label: "Map", icon: Map },
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
];

export default function Footer() {
  const pathname = usePathname();

  return (
    <>
      <div className="h-16 md:hidden"></div>
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t md:hidden z-50">
        <div className="container mx-auto px-4 h-16">
          <div className="flex justify-around items-center h-full">
            {navItems.map((item) => {
              // For dashboard, we check if the path starts with /dashboard
              const isActive =
                item.href === "/dashboard"
                  ? pathname.startsWith(item.href)
                  : pathname === item.href;
              return (
                <Link
                  href={item.href}
                  key={item.label}
                  className={cn(
                    "flex flex-col items-center justify-center text-sm transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-primary"
                  )}
                >
                  <item.icon className="h-6 w-6 mb-1" />
                  <span className="text-xs">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </footer>
       <footer className="hidden md:block border-t">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} ArogyaPath. All Rights Reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
