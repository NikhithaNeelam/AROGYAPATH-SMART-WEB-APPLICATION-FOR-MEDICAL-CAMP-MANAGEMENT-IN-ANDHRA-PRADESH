
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Stethoscope, Map, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard/camps", label: "Camps", icon: Stethoscope },
  { href: "/map", label: "Map", icon: Map },
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
];

export default function Footer() {
  const pathname = usePathname();

  // Hide footer on map page for mobile to give more space to the map
  if (pathname === '/map') {
    return null;
  }

  return (
    <>
      <div className="h-16 md:hidden"></div>
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t md:hidden z-50">
        <div className="container mx-auto px-4 h-16">
          <div className="flex justify-around items-center h-full">
            {navItems.map((item) => {
              const isActive =
                (item.href !== "/" && pathname.startsWith(item.href)) || pathname === item.href;
              return (
                <Link
                  href={item.href}
                  key={item.label}
                  className={cn(
                    "flex flex-col items-center justify-center text-sm transition-colors w-1/4",
                    isActive
                      ? "text-green-600"
                      : "text-muted-foreground hover:text-green-600"
                  )}
                >
                  <item.icon className="h-6 w-6 mb-1" />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </footer>
       <footer className="hidden md:block bg-gray-800 text-white">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} ArogyaPath. All Rights Reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
