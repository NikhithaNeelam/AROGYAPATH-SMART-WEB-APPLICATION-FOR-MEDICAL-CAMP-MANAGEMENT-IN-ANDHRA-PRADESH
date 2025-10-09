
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
import { useFirestore, useMemoFirebase, errorEmitter, FirestorePermissionError } from "@/firebase";
import { collection, query, onSnapshot } from "firebase/firestore";
import type { Camp } from "@/lib/data";
import { useState, useMemo, useEffect } from "react";
import dynamic from 'next/dynamic';
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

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
  const { toast } = useToast();

  const [camps, setCamps] = useState<(Camp & {id: string})[] | null>(null);
  const [loading, setLoading] = useState(true);

  const campsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "camps"));
  }, [firestore]);

  useEffect(() => {
    if (!campsQuery) {
        setLoading(false);
        return;
    }

    const unsubscribe = onSnapshot(campsQuery, (querySnapshot) => {
        const campsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Camp & {id: string}));
        setCamps(campsData);
        setLoading(false);
    }, async (error) => {
        const permissionError = new FirestorePermissionError({
          path: campsQuery.path,
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);

        toast({
          variant: "destructive",
          title: "Error fetching camps",
          description: "Using fallback data."
        })
        setCamps(staticCamps.map(c => ({...c, id: c.id.toString()})));
        setLoading(false);
    });

    return () => unsubscribe();
  }, [campsQuery, toast]);

  const filteredCamps = useMemo(() => {
    const data = camps || staticCamps.map(c => ({...c, id: c.id.toString()}));

    return data.filter(camp => {
      return (
          (district ? camp.district === district : true) &&
          (mandal ? camp.mandal === mandal : true) &&
          (status ? camp.status === status : true) &&
          (search ? camp.name.toLowerCase().includes(search.toLowerCase()) || camp.organization.toLowerCase().includes(search.toLowerCase()) : true)
      );
    })
  }, [camps, district, mandal, status, search]);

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
