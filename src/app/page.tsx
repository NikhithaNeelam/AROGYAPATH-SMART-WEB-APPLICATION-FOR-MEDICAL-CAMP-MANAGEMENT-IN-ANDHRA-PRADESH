
"use client";

import { camps as staticCamps, districts, mandals } from "@/lib/data";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ListFilter, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import type { Camp } from "@/lib/data";
import { useState, useMemo } from "react";
import dynamic from 'next/dynamic';
import { Skeleton } from "@/components/ui/skeleton";

const ArogyaMap = dynamic(() => import('@/components/map/arogya-map'), {
  ssr: false,
  loading: () => <Skeleton className="w-full h-full" />,
});


export default function Home() {
  const [district, setDistrict] = useState("");
  const [mandal, setMandal] = useState("");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const firestore = useFirestore();

  const campsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "camps");
  }, [firestore]);
  
  const { data: camps, loading } = useCollection<Camp>(campsQuery);

  const filteredCamps = useMemo(() => {
    if (loading || !camps) {
        return staticCamps;
    }
    return camps.filter(camp => {
      return (
          (district ? camp.district === district : true) &&
          (mandal ? camp.mandal === mandal : true) &&
          (status ? camp.status === status : true) &&
          (search ? camp.name.toLowerCase().includes(search.toLowerCase()) || camp.organization.toLowerCase().includes(search.toLowerCase()) : true)
      );
    })
  }, [camps, district, mandal, status, search, loading]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4 xl:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ListFilter className="h-5 w-5" />
                Filter Camps
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by name..." className="pl-10" onChange={(e) => setSearch(e.target.value)} />
              </div>
              <Select onValueChange={setDistrict} value={district}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by District" />
                </SelectTrigger>
                <SelectContent>
                  {districts.map((district) => (
                    <SelectItem key={district.id} value={district.name}>
                      {district.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select onValueChange={setMandal} value={mandal} disabled={!district}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Mandal" />
                </SelectTrigger>
                <SelectContent>
                   {mandals.filter(m => {
                        const districtObj = districts.find(d => d.name === district);
                        return districtObj && m.districtId === districtObj.id;
                    }).map((m) => (
                      <SelectItem key={m.id} value={m.name}>
                        {m.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <Select onValueChange={setStatus} value={status}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                  <SelectItem value="ongoing">Ongoing</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
              <Button className="w-full" onClick={() => {
                setDistrict("");
                setMandal("");
                setStatus("");
                setSearch("");
                const searchInput = document.querySelector('input[placeholder="Search by name..."]') as HTMLInputElement;
                if (searchInput) searchInput.value = "";
              }}>
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-8 xl:col-span-9">
          <div className="h-[400px] w-full rounded-lg border bg-card shadow-sm md:h-[600px] lg:h-full">
            <ArogyaMap camps={filteredCamps} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}
