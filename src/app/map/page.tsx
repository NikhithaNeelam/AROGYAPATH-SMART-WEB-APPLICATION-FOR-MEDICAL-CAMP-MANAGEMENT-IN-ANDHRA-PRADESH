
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
import { Eye, MapPin } from "lucide-react";
import { Camp, camps, districts } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

// Dynamically import the map component to prevent SSR issues with Leaflet
const ArogyaMap = dynamic(() => import("@/components/map/arogya-map"), {
  ssr: false,
  loading: () => <Skeleton className="h-[400px] w-full rounded-lg" />,
});

const statusColors = {
  completed: "bg-red-500",
  ongoing: "bg-blue-500",
  upcoming: "bg-green-500",
};

export default function MapPage() {
  const [allCamps] = useState<Camp[]>(camps);
  const [filteredDistrict, setFilteredDistrict] = useState("All Districts");
  const [filteredStatus, setFilteredStatus] = useState<"All Status" | Camp['status']>("All Status");

  const filteredCamps = useMemo(() => {
    return allCamps.filter((camp) => {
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
              <ArogyaMap camps={filteredCamps} loading={false} />
            </div>
            <div className="mt-4">
                <h3 className="font-semibold mb-2">Map Legend</h3>
                <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <span className={`h-3 w-3 rounded-full ${statusColors.upcoming}`}></span>
                        <span>Upcoming Camps</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className={`h-3 w-3 rounded-full ${statusColors.ongoing}`}></span>
                        <span>Ongoing Camps</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <span className={`h-3 w-3 rounded-full ${statusColors.completed}`}></span>
                        <span>Completed Camps</span>
                    </div>
                </div>
            </div>
          </CardContent>
        </Card>
        
        <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Filtered Camps</h2>
            <div className="space-y-4">
                {filteredCamps.map(camp => (
                    <Card key={camp.id} className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                            <div className="md:col-span-2">
                                <h3 className="font-bold text-lg">{camp.name}</h3>
                                <p className="text-sm text-muted-foreground">{camp.organization}</p>
                                <p className="text-sm text-muted-foreground flex items-center mt-1">
                                    <MapPin className="h-4 w-4 mr-1.5 flex-shrink-0" />
                                    {camp.mandal}, {camp.district}
                                </p>
                            </div>
                            <div className="flex items-center justify-between md:justify-end gap-4">
                               <Badge
                                    className={cn("text-xs capitalize h-7", {
                                        "bg-green-100 text-green-800 border-green-200": camp.status === "upcoming",
                                        "bg-blue-100 text-blue-800 border-blue-200": camp.status === "ongoing",
                                        "bg-red-100 text-red-800 border-red-200": camp.status === "completed",
                                    })}
                                >
                                    {camp.status}
                                </Badge>
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={`/camps/${camp.id}`}>
                                        <Eye className="h-4 w-4 mr-2"/>
                                        View
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
                {filteredCamps.length === 0 && (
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
