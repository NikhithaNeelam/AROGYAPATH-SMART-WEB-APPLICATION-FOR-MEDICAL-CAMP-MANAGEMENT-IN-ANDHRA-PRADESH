"use client";

import { useMemo, useState, useEffect } from "react";
import { Camp, camps as mockCamps } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Search,
  Building,
  MapPin,
  Calendar,
  Clock,
  Users,
  Eye,
  Bookmark,
} from "lucide-react";
import { useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, onSnapshot, getDocs } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { FirestorePermissionError, errorEmitter } from "@/firebase";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type CampWithId = Camp & { id: string };

const CampCard = ({ camp }: { camp: CampWithId }) => (
  <Card className="overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
    <div className="relative">
      <Image
        src={`https://picsum.photos/seed/${camp.id}/600/400`}
        alt={`Image for ${camp.name}`}
        width={600}
        height={400}
        className="w-full h-48 object-cover"
        data-ai-hint={
          camp.services.includes("Dental Scaling")
            ? "dental checkup"
            : camp.services.includes("Vision Test")
            ? "eye screening"
            : "medical screening"
        }
      />
      <Badge
        className={cn(
          "absolute top-3 right-3 capitalize text-sm h-7",
          {
            "bg-green-100 text-green-800 border-green-200": camp.status === "upcoming",
            "bg-blue-100 text-blue-800 border-blue-200": camp.status === "ongoing",
            "bg-red-100 text-red-800 border-red-200": camp.status === "completed",
          }
        )}
      >
        {camp.status}
      </Badge>
    </div>
    <div className="p-4">
      <h3 className="text-lg font-bold mb-2">{camp.name}</h3>
      <div className="space-y-2 text-sm text-muted-foreground">
        <p className="flex items-center gap-2">
          <Building className="w-4 h-4 text-green-600" />{" "}
          {camp.organization}
        </p>
        <p className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-green-600" /> {camp.mandal},{" "}
          {camp.district}
        </p>
        <p className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-green-600" />{" "}
          {new Date(camp.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <p className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-green-600" /> 09:00 AM - 05:00 PM
        </p>
        <p className="flex items-center gap-2">
          <Users className="w-4 h-4 text-green-600" /> 245 participants
        </p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {camp.services.map((service) => (
          <Badge key={service} variant="outline" className="text-xs">
            {service}
          </Badge>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2">
        <Button asChild className="w-full bg-green-600 hover:bg-green-700">
          <Link href={`/camps/${camp.id}`}>
            <Eye className="mr-2 h-4 w-4" /> View Details
          </Link>
        </Button>
        <Button variant="outline" size="icon">
          <Bookmark className="h-4 w-4" />
        </Button>
      </div>
    </div>
  </Card>
);

const CampSkeleton = () => (
  <Card className="overflow-hidden shadow-md">
    <Skeleton className="h-48 w-full" />
    <div className="p-4">
      <Skeleton className="h-6 w-3/4 mb-2" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-1/3" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Skeleton className="h-6 w-16" />
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-6 w-24" />
      </div>
      <div className="mt-4 flex gap-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-10" />
      </div>
    </div>
  </Card>
);


export default function CampsPage() {
  const [camps, setCamps] = useState<CampWithId[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All Camps");
  const firestore = useFirestore();
  const { toast } = useToast();

  const campsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "camps"));
  }, [firestore]);

  useEffect(() => {
    const fetchCamps = async () => {
      if (!campsQuery) {
        // Fallback to mock data if firestore is not available
        setCamps(mockCamps.map((c) => ({ ...c, id: c.id.toString() })));
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const querySnapshot = await getDocs(campsQuery);
        const campsData = querySnapshot.docs.map(
            (doc) => ({ id: doc.id, ...doc.data() } as CampWithId)
        );
        setCamps(campsData);
      } catch (error) {
          const permissionError = new FirestorePermissionError({
            path: "camps",
            operation: "list",
          });
          errorEmitter.emit("permission-error", permissionError);

          toast({
            variant: "destructive",
            title: "Error fetching camps",
            description: "Using fallback data due to a permissions issue.",
          });
          setCamps(mockCamps.map((c) => ({ ...c, id: c.id.toString() })));
      } finally {
        setLoading(false);
      }
    };
    fetchCamps();
  }, [campsQuery, toast]);

  const filteredCamps = useMemo(() => {
    const data = camps || [];
    return data.filter((camp) => {
      const searchMatch = search
        ? camp.name.toLowerCase().includes(search.toLowerCase()) ||
          camp.organization.toLowerCase().includes(search.toLowerCase()) ||
          camp.district.toLowerCase().includes(search.toLowerCase()) ||
          camp.mandal.toLowerCase().includes(search.toLowerCase())
        : true;
      const statusMatch =
        statusFilter === "All Camps" || camp.status === statusFilter.toLowerCase();
      return searchMatch && statusMatch;
    });
  }, [camps, search, statusFilter]);

  const filterOptions = ["All Camps", "Upcoming", "Ongoing", "Completed"];
  
  const getCount = (status: string) => {
    if (!camps) return 0;
    if (status === "All Camps") return camps.length;
    return camps.filter(c => c.status === status.toLowerCase()).length;
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Health Camps
        </h1>
        <p className="text-muted-foreground mt-1">
          Discover and track health camps across Andhra Pradesh
        </p>
      </div>
      <div className="relative mx-auto max-w-lg">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search camps by name, organization, location..."
          className="pl-10 h-12 rounded-full shadow-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex justify-center flex-wrap gap-2">
        {filterOptions.map((option) => (
          <Button
            key={option}
            variant={statusFilter === option ? "default" : "outline"}
            className={cn("rounded-full", statusFilter === option ? "bg-green-600 hover:bg-green-700" : "")}
            onClick={() => setStatusFilter(option)}
          >
            {option} ({getCount(option)})
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
            Array.from({ length: 6 }).map((_, i) => <CampSkeleton key={i} />)
        ) : filteredCamps.map((camp) => (
            <CampCard key={camp.id} camp={camp} />
        ))}
      </div>

      {!loading && filteredCamps.length === 0 && (
        <div className="text-center py-12 text-muted-foreground col-span-full">
          <p>No camps match the selected filters.</p>
        </div>
      )}
    </div>
  );
}
