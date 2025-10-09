
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  HeartPulse,
  LayoutGrid,
  Map,
  MapPin,
  PlusCircle,
  Search,
  Users,
  Stethoscope,
  Building,
  CalendarDays,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Camp, camps } from "@/lib/data";

const quickActions = [
  {
    label: "View Camps",
    icon: Stethoscope,
    href: "/map",
    color: "text-green-500",
    bgColor: "bg-green-50",
  },
  {
    label: "Interactive Map",
    icon: Map,
    href: "/map",
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    label: "Dashboard",
    icon: LayoutGrid,
    href: "/dashboard",
    color: "text-purple-500",
    bgColor: "bg-purple-50",
  },
  {
    label: "Register Camp",
    icon: PlusCircle,
    href: "/dashboard/schedule",
    color: "text-orange-500",
    bgColor: "bg-orange-50",
  },
];

const stats = [
    { label: "Total Camps", value: "1,247", icon: Stethoscope },
    { label: "Active Hospitals", value: "89", icon: Building },
    { label: "Panchayats", value: "156", icon: Users },
    { label: "Citizens Served", value: "45,892", icon: Users },
]

export default function Home() {
  const recentCamps = camps.slice(0, 3);
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="relative bg-gradient-to-r from-teal-500 to-blue-600 text-white py-20 md:py-32">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="container mx-auto px-4 relative">
                <div className="max-w-3xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline">Welcome to ArogyaPath</h1>
                    <p className="mt-4 text-lg md:text-xl text-white/90">
                        Streamlining rural health camp management across Andhra Pradesh. Connecting hospitals, NGOs, Panchayats, and citizens for better healthcare access.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <div className="relative w-full max-w-md">
                            <Input 
                                type="text"
                                placeholder="Search for camps, services, or locations"
                                className="w-full h-12 rounded-full pl-5 pr-12 text-gray-800"
                            />
                            <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        </div>
                        <Button size="lg" className="rounded-full bg-white text-primary hover:bg-gray-100 h-12 px-8">
                            <MapPin className="mr-2 h-5 w-5" />
                            Explore Map
                        </Button>
                    </div>
                </div>
            </div>
        </section>

        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        const colors = ["bg-green-100 text-green-600", "bg-blue-100 text-blue-600", "bg-purple-100 text-purple-600", "bg-orange-100 text-orange-600"];
                        return (
                            <Card key={stat.label} className="p-4 md:p-6">
                                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto ${colors[index % 4]}`}>
                                    <Icon className="w-6 h-6" />
                                </div>
                                <p className="text-3xl font-bold mt-4">{stat.value}</p>
                                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                            </Card>
                        )
                    })}
                </div>

                <div className="mt-16">
                    <h2 className="text-3xl font-bold text-center font-headline">Quick Actions</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-8">
                        {quickActions.map(action => (
                            <Link href={action.href} key={action.label}>
                                <Card className="group hover:shadow-lg transition-shadow text-center p-6">
                                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${action.bgColor} group-hover:scale-110 transition-transform`}>
                                        <action.icon className={`w-8 h-8 ${action.color}`} />
                                    </div>
                                    <p className="font-semibold mt-4">{action.label}</p>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="mt-16">
                    <div className="flex justify-between items-center mb-6">
                         <h2 className="text-3xl font-bold font-headline">Recent Health Camps</h2>
                         <Link href="/map" className="flex items-center text-primary font-semibold hover:underline">
                            View All <ArrowRight className="ml-1 h-4 w-4" />
                         </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recentCamps.map(camp => (
                            <Card key={camp.id} className="p-6 group hover:shadow-xl transition-shadow">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-lg mb-2">{camp.name}</h3>
                                    <Badge
                                        className={cn("text-xs capitalize", {
                                            "bg-blue-100 text-blue-800 border-blue-200": camp.status === "upcoming",
                                            "bg-yellow-100 text-yellow-800 border-yellow-200": camp.status === "ongoing",
                                            "bg-green-100 text-green-800 border-green-200": camp.status === "completed",
                                        })}
                                    >
                                        {camp.status}
                                    </Badge>
                                </div>
                                <p className="text-muted-foreground text-sm flex items-center mt-2">
                                    <MapPin className="h-4 w-4 mr-2" />
                                    {camp.mandal}, {camp.district}
                                </p>
                                <p className="text-muted-foreground text-sm flex items-center mt-2">
                                    <CalendarDays className="h-4 w-4 mr-2" />
                                    {new Date(camp.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                </p>
                                <p className="text-muted-foreground text-sm flex items-center mt-2">
                                    <Building className="h-4 w-4 mr-2" />
                                    {camp.organization}
                                </p>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
      </main>
    </div>
  );
}
