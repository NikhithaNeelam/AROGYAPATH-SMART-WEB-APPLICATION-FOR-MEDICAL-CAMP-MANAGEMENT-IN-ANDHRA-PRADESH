"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { districts, mandals } from "@/lib/data";
import { Calendar as CalendarIcon, MapPin } from "lucide-react";
import React, { FormEvent, useState } from "react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useUser, useFirestore } from "@/firebase";
import { addDoc, collection } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";
import { useRouter } from "next/navigation";


export default function SchedulePage() {
  const [date, setDate] = React.useState<Date>();
  const [district, setDistrict] = useState("");
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();


  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user || !firestore) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "You must be logged in to schedule a camp.",
      });
      return;
    }
    const formData = new FormData(event.currentTarget);
    const campData = {
      name: formData.get("camp-name") as string,
      district: district,
      mandal: formData.get("mandal") as string,
      lat: parseFloat(formData.get("latitude") as string),
      lng: parseFloat(formData.get("longitude") as string),
      date: date ? format(date, "yyyy-MM-dd") : "",
      services: formData.get("services") as string,
      organization: user.displayName || "Unknown Organization",
      organizerId: user.uid,
      status: "upcoming" as const,
    };
    
    if (Object.values(campData).some(val => !val && val !== 0)) {
        toast({
            variant: "destructive",
            title: "Missing Fields",
            description: "Please fill out all fields to schedule a camp.",
        });
        return;
    }

    const campsCollection = collection(firestore, "camps");
    addDoc(campsCollection, campData)
      .then((docRef) => {
        toast({
          title: "Success!",
          description: `Camp "${campData.name}" has been scheduled.`,
        });
        router.push("/dashboard/camps");
      })
      .catch((e: any) => {
        const permissionError = new FirestorePermissionError({
            path: campsCollection.path,
            operation: 'create',
            requestResourceData: campData,
        });

        errorEmitter.emit('permission-error', permissionError);
        toast({
          variant: "destructive",
          title: "Uh oh! Something went wrong.",
          description: "Could not schedule the camp. Check console for errors.",
        });
      });
  };


  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        Schedule a New Camp
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Camp Details</CardTitle>
          <CardDescription>
            Fill out the form below to propose a new medical camp.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="camp-name">Camp Name</Label>
              <Input
                id="camp-name"
                name="camp-name"
                placeholder="e.g., General Health Check-up"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="grid gap-2">
                <Label htmlFor="district">District</Label>
                <Select name="district" onValueChange={setDistrict}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select District" />
                  </SelectTrigger>
                  <SelectContent>
                    {districts.map((d) => (
                      <SelectItem key={d.id} value={d.name}>
                        {d.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="mandal">Mandal</Label>
                <Select name="mandal">
                  <SelectTrigger>
                    <SelectValue placeholder="Select Mandal" />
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
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Location Coordinates</Label>
              <div className="flex items-center gap-2">
                <Input name="latitude" placeholder="Latitude" />
                <Input name="longitude" placeholder="Longitude" />
                <Button variant="outline" size="icon" type="button" onClick={() => {
                  if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition((position) => {
                      const { latitude, longitude } = position.coords;
                      (document.querySelector('input[name="latitude"]') as HTMLInputElement).value = latitude.toString();
                      (document.querySelector('input[name="longitude"]') as HTMLInputElement).value = longitude.toString();
                    });
                  }
                }}>
                  <MapPin className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="date">Camp Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="services">Services Offered</Label>
              <Textarea
                id="services"
                name="services"
                placeholder="List the services that will be provided, separated by commas."
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit">Submit for Approval</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
