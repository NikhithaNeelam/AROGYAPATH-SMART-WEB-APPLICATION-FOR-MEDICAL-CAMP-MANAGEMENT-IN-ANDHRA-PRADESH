
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  LayoutGrid,
  Map as MapIcon,
  PlusCircle,
  Users,
  Stethoscope,
  Building,
  CalendarDays,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Camp, camps } from "@/lib/data";
import { useRouter } from "next/navigation";

const quickActions = [
  {
    label: "View Camps",
    icon: Stethoscope,
    href: "/dashboard/camps",
    color: "bg-green-100 text-green-700",
  },
  {
    label: "Interactive Map",
    icon: MapIcon,
    href: "/map",
    color: "bg-blue-100 text-blue-700",
  },
  {
    label: "Dashboard",
    icon: LayoutGrid,
    href: "/dashboard",
    color: "bg-purple-100 text-purple-700",
  },
  {
    label: "Register Camp",
    icon: PlusCircle,
    href: "/dashboard/schedule",
    color: "bg-orange-100 text-orange-700",
  },
];

const stats = [
  { label: "Total Camps", value: "1,247", icon: Stethoscope, color: "text-green-500" },
  { label: "Hospitals & NGOs", value: "89", icon: Building, color: "text-blue-500" },
  { label: "Panchayats", value: "156", icon: Users, color: "text-purple-500" },
  { label: "Citizens Served", value: "45,892", icon: Users, color: "text-orange-500" },
];

export default function Home() {
  const router = useRouter();
  const recentCamps = camps.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <main className="flex-1">
        <section className="bg-gradient-to-br from-green-500 to-blue-600 text-white">
          <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold font-headline">
              Welcome to ArogyaPath
            </h1>
            <p className="mt-4 text-lg max-w-2xl mx-auto text-green-100">
              Streamlining rural medical camp management across Andhra Pradesh.
              Connecting hospitals, NGOs, Panchayats, and citizens for better
              healthcare access.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="rounded-full bg-white text-blue-600 hover:bg-gray-100 h-12 px-8 shadow-lg"
                onClick={() => router.push("/map")}
              >
                <MapPin className="mr-2 h-5 w-5" />
                Explore Map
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
                  <Card
                    key={stat.label}
                    className="p-4 text-center border-none shadow-md bg-white flex flex-col items-center justify-center"
                  >
                     <div className={`p-3 rounded-full mb-2 ${stat.color.replace('text-', 'bg-').replace('-500', '-100')}`}>
                        <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <p className="text-2xl font-bold text-gray-800">
                      {stat.value}
                    </p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="pb-16">
            <div className="container mx-auto px-4">
                 <h2 className="text-2xl font-bold text-center font-headline text-gray-800 mb-8">Quick Actions</h2>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                     {quickActions.map(action => (
                         <Link href={action.href} key={action.label}>
                            <Card className="p-4 text-center border-none shadow-md bg-white hover:shadow-lg transition-shadow h-full">
                                <div className={`p-4 inline-block rounded-full mb-2 ${action.color}`}>
                                    <action.icon className="w-6 h-6"/>
                                </div>
                                <p className="font-semibold text-gray-700">{action.label}</p>
                            </Card>
                         </Link>
                     ))}
                 </div>
            </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold font-headline text-gray-800">
                Recent Medical Camps
              </h2>
              <Button variant="ghost" asChild>
                <Link
                  href="/map"
                  className="flex items-center text-green-600 font-semibold"
                >
                  View All <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="space-y-4">
              {recentCamps.map((camp) => (
                <Card
                  key={camp.id}
                  className="p-4 group hover:shadow-lg transition-shadow border-none bg-gray-50"
                >
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                        <div className="mb-4 sm:mb-0">
                            <h3 className="font-bold text-lg text-gray-800">
                                {camp.name}
                            </h3>
                            <div className="flex flex-wrap items-center text-sm text-muted-foreground mt-2 gap-x-4 gap-y-1">
                                <p className="flex items-center">
                                    <MapPin className="h-4 w-4 mr-1.5" />
                                    {camp.mandal}, {camp.district}
                                </p>
                                <p className="flex items-center">
                                    <CalendarDays className="h-4 w-4 mr-1.5" />
                                    {new Date(camp.date).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </p>
                                <p className="flex items-center">
                                    <Building className="h-4 w-4 mr-1.5" />
                                    {camp.organization}
                                </p>
                            </div>
                        </div>
                         <Badge
                            className={cn("text-xs capitalize h-6 self-start sm:self-center", {
                            "bg-blue-100 text-blue-800 hover:bg-blue-100/80 border-blue-200":
                                camp.status === "ongoing",
                            "bg-green-100 text-green-800 hover:bg-green-100/80 border-green-200":
                                camp.status === "upcoming",
                            "bg-gray-100 text-gray-800 hover:bg-gray-100/80 border-gray-200":
                                camp.status === "completed",
                            })}
                        >
                            {camp.status}
                        </Badge>
                    </div>

                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
