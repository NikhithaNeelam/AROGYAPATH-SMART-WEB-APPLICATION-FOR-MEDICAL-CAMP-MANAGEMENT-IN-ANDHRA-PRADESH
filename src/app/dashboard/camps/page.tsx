"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Camp } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

export default function CampsPage() {
  const firestore = useFirestore();
  const campsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "camps");
  }, [firestore]);
  const { data: camps, loading } = useCollection<Camp>(campsQuery);

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Manage Medical Camps
        </h1>
        <div className="border rounded-lg p-4">
          <Skeleton className="h-8 w-1/4 mb-4" />
          <div className="space-y-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        Manage Medical Camps
      </h1>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Camp Name</TableHead>
              <TableHead>Organization</TableHead>
              <TableHead>District</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {camps?.map((camp) => (
              <TableRow key={camp.id}>
                <TableCell className="font-medium">{camp.name}</TableCell>
                <TableCell>{camp.organization}</TableCell>
                <TableCell>{camp.district}</TableCell>
                <TableCell>{new Date(camp.date).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      camp.status === "upcoming" ? "default" :
                      camp.status === "ongoing" ? "secondary" :
                      "destructive"
                    }
                    className={cn({
                      "bg-green-500/80 text-green-50": camp.status === "upcoming",
                      "bg-blue-500/80 text-blue-50": camp.status === "ongoing",
                      "bg-red-500/80 text-red-50": camp.status === "completed",
                    })}
                  >
                    {camp.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
             {camps?.length === 0 && (
                <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        No camps found.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
