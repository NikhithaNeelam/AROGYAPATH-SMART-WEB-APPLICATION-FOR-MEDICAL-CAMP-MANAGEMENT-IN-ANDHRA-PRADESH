
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  HeartPulse,
  LayoutGrid,
  Map as MapIcon,
  PlusCircle,
  Search,
  Users,
  Stethoscope,
  Building,
  CalendarDays,
  MapPin
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Camp, camps } from "@/lib/data";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const ArogyaMap = dynamic(() => import("@/components/map/arogya-map"), {
  ssr: false,
  loading: () => <Skeleton className="h-[400px] w-full rounded-lg" />,
});

const quickActions = [
  {
    label: "View Camps",
    icon: Stethoscope,
    href: "/dashboard/camps",
  },
  {
    label: "Interactive Map",
    icon: MapIcon,
    href: "/map",
  },
  {
    label: "Dashboard",
    icon: LayoutGrid,
    href: "/dashboard",
  },
  {
    label: "Register Camp",
    icon: PlusCircle,
    href: "/dashboard/schedule",
  },
];

const stats = [
    { label: "Total Camps", value: "1,247", icon: Stethoscope },
    { label: "Citizens Served", value: "45,892", icon: Users },
    { label: "Hospitals & NGOs", value: "89", icon: Building },
    { label: "Panchayats", value: "156", icon: Users },
]

export default function Home() {
  const router = useRouter();
  const recentCamps = camps.slice(0, 3);
  
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <main className="flex-1">
        <section className="bg-white">
            <div className="container mx-auto px-4 py-16 text-center">
                <div className="mb-4 flex justify-center">
                    <Badge variant="outline" className="border-green-300 bg-green-50 text-green-700">
                        Connecting Health, Connecting Communities
                    </Badge>
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 font-headline">ArogyaPath</h1>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                    Streamlining rural health camp management across Andhra Pradesh.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button size="lg" className="rounded-full bg-green-600 hover:bg-green-700 h-12 px-8" onClick={() => router.push('/map')}>
                        <MapPin className="mr-2 h-5 w-5" />
                        Explore Camps on Map
                    </Button>
                    <Button size="lg" variant="outline" className="rounded-full h-12 px-8" onClick={() => router.push('/dashboard')}>
                         <LayoutGrid className="mr-2 h-5 w-5" />
                        Go to Dashboard
                    </Button>
                </div>
            </div>
        </section>
        
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <Card key={stat.label} className="p-4 text-center border-none shadow-md bg-white">
                                <Icon className="w-8 h-8 mx-auto text-green-500 mb-2" />
                                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                                <p className="text-sm text-muted-foreground">{stat.label}</p>
                            </Card>
                        )
                    })}
                </div>
            </div>
        </section>
        
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center font-headline text-gray-800">Camps Overview</h2>
                <p className="text-muted-foreground text-center mt-2 mb-8">A live look at health camps across the state.</p>
                <div className="h-[400px] w-full rounded-lg overflow-hidden border">
                    <ArogyaMap camps={camps.slice(0, 15)} loading={false} />
                </div>
            </div>
        </section>

        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-6">
                     <h2 className="text-3xl font-bold font-headline text-gray-800">Recent Health Camps</h2>
                     <Button variant="ghost" asChild>
                        <Link href="/map" className="flex items-center text-green-600 font-semibold">
                            View All <ArrowRight className="ml-1 h-4 w-4" />
                         </Link>
                     </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recentCamps.map(camp => (
                        <Card key={camp.id} className="p-6 group hover:shadow-xl transition-shadow border-none bg-white">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-lg mb-2 text-gray-800">{camp.name}</h3>
                                <Badge
                                    className={cn("text-xs capitalize", {
                                        "bg-green-100 text-green-800 border-green-200": camp.status === "upcoming",
                                        "bg-blue-100 text-blue-800 border-blue-200": camp.status === "ongoing",
                                        "bg-red-100 text-red-800 border-red-200": camp.status === "completed",
                                    })}
                                >
                                    {camp.status}
                                </Badge>
                            </div>
                            <p className="text-muted-foreground text-sm flex items-center mt-2">
                                <Building className="h-4 w-4 mr-2" />
                                {camp.organization}
                            </p>
                            <p className="text-muted-foreground text-sm flex items-center mt-1">
                                <MapPin className="h-4 w-4 mr-2" />
                                {camp.mandal}, {camp.district}
                            </p>
                            <p className="text-muted-foreground text-sm flex items-center mt-1">
                                <CalendarDays className="h-4 w-4 mr-2" />
                                {new Date(camp.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      </main>
    </div>
  );
}
