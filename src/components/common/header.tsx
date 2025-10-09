
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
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
  LogOut,
  Home,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Since we have a mock login, we can use localStorage to persist state.
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, [pathname]); // Re-check on route change


  const handleSignOut = async () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    router.push("/");
  };


  const navLinks = [
    { href: "/", label: "Home", icon: Home, public: true },
    { href: "/map", label: "Camps Map", icon: Map, public: true },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, public: false },
  ];

  const displayedNavLinks = isLoggedIn ? navLinks : navLinks.filter(l => l.public);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2 mr-auto">
          <HeartPulse className="h-8 w-8 text-green-500" />
          <span className="text-xl font-bold tracking-tight text-gray-800 font-headline">
            ArogyaPath
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          {displayedNavLinks.map((link) => (
             <Button asChild variant="ghost" key={link.href} className={cn(
                "font-semibold",
                pathname === link.href ? "text-green-600" : "text-gray-600"
             )}>
                <Link href={link.href}>{link.label}</Link>
             </Button>
          ))}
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

          {isLoggedIn ? (
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                        <Avatar className="h-9 w-9">
                        <AvatarImage src="" alt="Demo User" />
                        <AvatarFallback>DU</AvatarFallback>
                        </Avatar>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuItem disabled>
                        <div className="flex flex-col space-y-1">
                            <p className="text-sm font-medium leading-none">Demo User</p>
                            <p className="text-xs leading-none text-muted-foreground">
                                demo@user.com
                            </p>
                        </div>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut}>
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild>
                <Link href="/login">Login</Link>
            </Button>
          )}

        </nav>

        {/* Mobile Nav Trigger */}
        <div className="md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu />
                </Button>
                </SheetTrigger>
                <SheetContent side="right">
                 <div className="flex flex-col gap-4 py-8">
                    {displayedNavLinks.map(({ href, label, icon: Icon }) => (
                         <SheetClose asChild key={href}>
                            <Link href={href} className={cn(
                                "flex items-center p-4 text-lg font-semibold rounded-lg",
                                pathname === href ? "bg-green-50 text-green-600" : "text-muted-foreground hover:bg-gray-100"
                            )}>
                                <Icon className="mr-4 h-6 w-6" />
                                {label}
                            </Link>
                        </SheetClose>
                    ))}
                    </div>
                    <div className="absolute bottom-8 left-4 right-4">
                        {isLoggedIn ? (
                             <Button onClick={handleSignOut} className="w-full">Logout</Button>
                        ): (
                            <>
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
                            </>
                        )}
                    </div>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
