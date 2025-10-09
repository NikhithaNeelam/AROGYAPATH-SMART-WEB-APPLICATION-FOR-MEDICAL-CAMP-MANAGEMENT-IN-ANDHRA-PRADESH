"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  HeartPulse,
  LayoutDashboard,
  Menu,
  Globe,
  ChevronDown,
  UserCircle,
  Map,
  Stethoscope,
  Home,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/map", label: "Camps", icon: Stethoscope },
    { href: "/map", label: "Map", icon: Map },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2 mr-auto">
          <HeartPulse className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tight text-primary font-headline">
            ArogyaPath
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost">
                <Globe className="h-4 w-4 mr-2" />
                English
                <ChevronDown className="h-4 w-4 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>English</DropdownMenuItem>
              <DropdownMenuItem>Telugu</DropdownMenuItem>
              <DropdownMenuItem>Hindi</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                    <UserCircle className="h-6 w-6" />
                </Button>
            </DropdownMenuTrigger>
             <DropdownMenuContent align="end">
              <DropdownMenuItem asChild><Link href="/login">Login</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/register">Register</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center">
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="mr-2">
                    <Globe className="h-4 w-4 mr-1" />
                    <ChevronDown className="h-4 w-4" />
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                <DropdownMenuItem>English</DropdownMenuItem>
                <DropdownMenuItem>Telugu</DropdownMenuItem>
                <DropdownMenuItem>Hindi</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <Sheet>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu />
                </Button>
                </SheetTrigger>
                <SheetContent side="right">
                 <div className="flex flex-col gap-4 py-8">
                    {navLinks.map(({ href, label, icon: Icon }) => (
                         <SheetClose asChild key={href}>
                            <Link href={href} className={cn(
                                "flex items-center p-4 text-lg font-semibold rounded-lg",
                                pathname === href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                            )}>
                                <Icon className="mr-4 h-6 w-6" />
                                {label}
                            </Link>
                        </SheetClose>
                    ))}
                    </div>
                    <div className="absolute bottom-8 left-4 right-4">
                        <SheetClose asChild>
                             <Link href="/login">
                                <Button className="w-full mb-2">Login</Button>
                             </Link>
                        </SheetClose>
                        <SheetClose asChild>
                            <Link href="/register">
                                <Button variant="outline" className="w-full">Register</Button>
                            </Link>
                        </SheetClose>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
