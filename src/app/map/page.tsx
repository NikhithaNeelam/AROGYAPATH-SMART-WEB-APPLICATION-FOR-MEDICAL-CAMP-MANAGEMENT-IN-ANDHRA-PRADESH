"use client";

import React, { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, MapPin, Building, Calendar, Clock, Users, Bookmark } from "lucide-react";
import type { Camp } from "@/lib/data";
import { districts } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import Image from "next/image";
import { useCollection } from "@/firebase";


const ArogyaMap = dynamic(() => import("@/components/map/arogya-map"), {
  ssr: false,
  loading: () => <Skeleton className="h-[400px] w-full rounded-lg" />,
});

const statusColors = {
  completed: "red",
  ongoing: "blue",
  upcoming: "green",
};

export default function MapPage() {
  const { data: allCamps, loading } = useCollection<Camp>("camps");
  const [filteredDistrict, setFilteredDistrict] = useState("All Districts");
  const [filteredStatus, setFilteredStatus] = useState<"All Status" | Camp['status']>("All Status");

  const filteredCamps = useMemo(() => {
    const camps = allCamps || [];
    return camps.filter((camp) => {
      const districtMatch =
        filteredDistrict === "All Districts" || camp.district === filteredDistrict;
      const statusMatch =
        filteredStatus === "All Status" || camp.status === filteredStatus;
      return districtMatch && statusMatch;
    });
  }, [allCamps, filteredDistrict, filteredStatus]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 font-headline">
            Health Camps Map
          </h1>
          <p className="text-muted-foreground mt-1">
            Interactive map showing health camps across Andhra Pradesh
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="text-sm font-medium text-gray-700">District</label>
            <Select
              value={filteredDistrict}
              onValueChange={setFilteredDistrict}
            >
              <SelectTrigger className="w-full mt-1 bg-white">
                <SelectValue placeholder="All Districts" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Districts">All Districts</SelectItem>
                {districts.map((d) => (
                  <SelectItem key={d.id} value={d.name}>
                    {d.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Status</label>
            <Select
                value={filteredStatus}
                onValueChange={(value) => setFilteredStatus(value as any)}
            >
              <SelectTrigger className="w-full mt-1 bg-white">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Status">All Status</SelectItem>
                <SelectItem value="upcoming">Upcoming</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Card className="mb-8">
          <CardContent className="p-4">
            <div className="mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Andhra Pradesh Health Camps</h2>
                <p className="text-sm text-muted-foreground">{filteredCamps.length} camps found</p>
            </div>
            <div className="h-[400px] w-full rounded-lg overflow-hidden">
              <ArogyaMap camps={filteredCamps} loading={loading} />
            </div>
            <div className="mt-4">
                <h3 className="font-semibold mb-2">Map Legend</h3>
                <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <span className={`h-3 w-3 rounded-full bg-green-500`}></span>
                        <span>Upcoming Camps</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className={`h-3 w-3 rounded-full bg-blue-500`}></span>
                        <span>Ongoing Camps</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <span className={`h-3 w-3 rounded-full bg-red-500`}></span>
                        <span>Completed Camps</span>
                    </div>
                </div>
            </div>
          </CardContent>
        </Card>
        
        <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 font-headline">Filtered Camps</h2>
            <div className="space-y-6">
                {loading ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-64 w-full" />) 
                : filteredCamps.map(camp => (
                    <Card key={camp.id} className="overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                        <div className="relative">
                            <Image
                                src={`https://picsum.photos/seed/${camp.id}/600/400`}
                                alt={`Image for ${camp.name}`}
                                width={600}
                                height={400}
                                className="w-full h-48 object-cover"
                                data-ai-hint={
                                  (camp.services as unknown as string[]).includes("Dental Scaling")
                                    ? "dental checkup"
                                    : (camp.services as unknown as string[]).includes("Vision Test")
                                    ? "eye screening"
                                    : "medical screening"
                                }
                            />
                            <Badge
                                className={cn("absolute top-3 right-3 capitalize text-sm h-7", {
                                "bg-green-100 text-green-800 border-green-200": camp.status === "upcoming",
                                "bg-blue-100 text-blue-800 border-blue-200": camp.status === "ongoing",
                                "bg-red-100 text-red-800 border-red-200": camp.status === "completed",
                                })}
                            >
                                {camp.status}
                            </Badge>
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-bold mb-2">{camp.name}</h3>
                            <div className="space-y-2 text-sm text-muted-foreground">
                                <p className="flex items-center gap-2"><Building className="w-4 h-4 text-green-600" /> {camp.organization}</p>
                                <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-green-600" /> {camp.mandal}, {camp.district}</p>
                                <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-green-600" /> {new Date(camp.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                <p className="flex items-center gap-2"><Clock className="w-4 h-4 text-green-600" /> 09:00 AM - 05:00 PM</p>
                                <p className="flex items-center gap-2"><Users className="w-4 h-4 text-green-600" /> 245 participants</p>
                            </div>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {(typeof camp.services === 'string' ? camp.services.split(',') : camp.services as unknown as string[]).map((service) => (
                                <Badge key={service} variant="outline" className="text-xs">{service}</Badge>
                                ))}
                            </div>
                            <div className="mt-4 flex items-center gap-2">
                                <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                                    <Link href={`/camps/${camp.id}`}>
                                        <Eye className="mr-2 h-4 w-4"/> View Details
                                    </Link>
                                </Button>
                                <Button variant="outline" size="icon">
                                  <Bookmark className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
                {!loading && filteredCamps.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        <p>No camps match the selected filters.</p>
                    </div>
                )}
            </div>
        </div>

      </div>
    </div>
  );
}
