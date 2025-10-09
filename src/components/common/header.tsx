"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  HeartPulse,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  UserPlus,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useUser } from "@/firebase/auth/use-user";

export default function Header() {
  const pathname = usePathname();
  const { user, signOut } = useUser();

  const navLinks = user
    ? [
        { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { href: "#", label: "Logout", icon: LogOut, onClick: () => signOut() },
      ]
    : [
        { href: "/login", label: "Login", icon: LogIn },
        { href: "/register", label: "Register", icon: UserPlus },
      ];


  const renderNavLinks = (isMobile = false) =>
    navLinks.map(({ href, label, icon: Icon, onClick }) => (
      <Button
        key={label}
        variant={pathname === href ? "secondary" : "ghost"}
        asChild={!onClick}
        className={cn("w-full justify-start", { "text-lg p-6": isMobile })}
        onClick={onClick}
      >
        {onClick ? (
            <>
                <Icon className="mr-2 h-4 w-4" />
                {label}
            </>
        ) : (
            <Link href={href}>
                <Icon className="mr-2 h-4 w-4" />
                {label}
            </Link>
        )}
        
      </Button>
    ));

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <HeartPulse className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tight text-primary font-headline">
            ArogyaPath
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {renderNavLinks()}
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 py-8">
                {renderNavLinks(true)}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
