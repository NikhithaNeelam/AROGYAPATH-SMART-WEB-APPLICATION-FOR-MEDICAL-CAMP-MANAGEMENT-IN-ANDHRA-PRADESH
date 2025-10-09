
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
import { Camp, camps as mockCamps } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ListFilter, Search } from "lucide-react";

export default function CampsPage() {
  const [camps] = useState<Camp[]>(mockCamps);
  const [search, setSearch] = useState("");
  const [statusFilters, setStatusFilters] = useState<string[]>([]);

  const filteredCamps = useMemo(() => {
    return camps.filter(camp => {
      const searchMatch = search ? 
        camp.name.toLowerCase().includes(search.toLowerCase()) || 
        camp.organization.toLowerCase().includes(search.toLowerCase()) ||
        camp.district.toLowerCase().includes(search.toLowerCase()) ||
        camp.mandal.toLowerCase().includes(search.toLowerCase())
        : true;
      const statusMatch = statusFilters.length > 0 ? statusFilters.includes(camp.status) : true;
      return searchMatch && statusMatch;
    });
  }, [camps, search, statusFilters]);

  const toggleStatusFilter = (status: string) => {
    setStatusFilters(prev => 
      prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
    );
  };

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Manage Medical Camps
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search camps by name, organization, district, or mandal..." 
            className="pl-10" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-10 gap-1">
              <ListFilter className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Filter
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={statusFilters.includes("upcoming")}
              onCheckedChange={() => toggleStatusFilter("upcoming")}
            >
              Upcoming
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={statusFilters.includes("ongoing")}
              onCheckedChange={() => toggleStatusFilter("ongoing")}
            >
              Ongoing
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={statusFilters.includes("completed")}
              onCheckedChange={() => toggleStatusFilter("completed")}
            >
              Completed
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Camp Name</TableHead>
              <TableHead>Organization</TableHead>
              <TableHead>District</TableHead>
              <TableHead>Mandal</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCamps.map((camp) => (
              <TableRow key={camp.id}>
                <TableCell className="font-medium">{camp.name}</TableCell>
                <TableCell>{camp.organization}</TableCell>
                <TableCell>{camp.district}</TableCell>
                <TableCell>{camp.mandal}</TableCell>
                <TableCell>{new Date(camp.date).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge
                    className={cn({
                      "bg-blue-100 text-blue-800 border-blue-200": camp.status === "upcoming",
                      "bg-yellow-100 text-yellow-800 border-yellow-200": camp.status === "ongoing",
                      "bg-green-100 text-green-800 border-green-200": camp.status === "completed",
                    })}
                  >
                    {camp.status.charAt(0).toUpperCase() + camp.status.slice(1)}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
             {filteredCamps.length === 0 && (
                <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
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
