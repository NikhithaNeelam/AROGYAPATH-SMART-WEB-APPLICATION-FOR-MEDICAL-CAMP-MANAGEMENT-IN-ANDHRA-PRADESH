
"use client";

import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Building,
  Calendar,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  User,
  Check,
  Stethoscope,
  Map,
  Users,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";
import { useDoc } from "@/firebase";
import { doc } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import type { Camp } from "@/lib/data";

const ArogyaMap = dynamic(() => import("@/components/map/arogya-map"), {
    ssr: false,
    loading: () => <Skeleton className="h-[200px] w-full rounded-lg" />,
  });

const InfoItem = ({
  icon: Icon,
  text,
}: {
  icon: React.ElementType;
  text: string;
}) => (
  <div className="flex items-center gap-3 text-muted-foreground">
    <Icon className="h-5 w-5 text-green-600" />
    <span>{text}</span>
  </div>
);

const DetailListItem = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-3">
    <Check className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
    <span>{children}</span>
  </li>
);

export default function CampDetailPage() {
  const params = useParams();
  const campId = params.id as string;
  const firestore = useFirestore();

  const docRef = firestore && campId ? doc(firestore, 'camps', campId) : null;
  const { data: camp, loading } = useDoc<Camp>(docRef);

  if (loading) {
    return (
        <div className="container mx-auto px-4 py-8">
            <Skeleton className="h-8 w-48 mb-6" />
            <Skeleton className="w-full h-[600px]" />
        </div>
    );
  }

  if (!camp) {
    return notFound();
  }

  const services = typeof camp.services === 'string' ? camp.services.split(',').map(s => s.trim()) : [];

  const healthConditions = [
    "Diabetes",
    "Hypertension",
    "General Checkup",
    "Blood Test",
    "ECG",
    "BMI Check",
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/map"
          className="inline-flex items-center gap-2 text-green-600 font-semibold mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Camps
        </Link>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="relative">
            <Image
              src={`https://picsum.photos/seed/${camp.id}/800/400`}
              alt={`Image for ${camp.name}`}
              width={800}
              height={400}
              className="w-full h-48 md:h-64 object-cover"
              data-ai-hint="medical camp health screening"
            />
            <Badge
              className={`absolute top-4 right-4 capitalize text-sm h-7 ${
                camp.status === "ongoing"
                  ? "bg-blue-100 text-blue-800 border-blue-200"
                  : camp.status === "upcoming" ? "bg-green-100 text-green-800 border-green-200"
                  : "bg-gray-100 text-gray-800 border-gray-200"
              }`}
            >
              {camp.status}
            </Badge>
          </div>

          <div className="p-6">
            <h1 className="text-3xl font-bold font-headline mb-1">
              {camp.name}
            </h1>
            <div className="flex items-center gap-2 text-lg text-green-600 font-semibold mb-6">
              <Building className="h-5 w-5" />
              <span>{camp.organization}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-8">
              <InfoItem icon={MapPin} text={`${camp.mandal}, ${camp.district}`} />
              <InfoItem
                icon={Calendar}
                text={new Date(camp.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              />
              <InfoItem icon={Clock} text="09:00 AM - 05:00 PM" />
              <InfoItem icon={Users} text="245 / 500 participants" />
              <InfoItem icon={Phone} text="+91 9876543210" />
              <InfoItem icon={User} text="Mr. Venkat Rao" />
            </div>

            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="details">
                  <Stethoscope className="mr-2 h-4 w-4" /> Details
                </TabsTrigger>
                <TabsTrigger value="location">
                  <Map className="mr-2 h-4 w-4" /> Location
                </TabsTrigger>
                <TabsTrigger value="doctors">
                  <User className="mr-2 h-4 w-4" /> Doctors
                </TabsTrigger>
              </TabsList>
              <TabsContent value="details">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-2">About This Camp</h2>
                    <p className="text-muted-foreground">
                      Comprehensive health screening camp focusing on early
                      detection of diabetes, hypertension, and general health
                      assessment. Free consultation, basic tests, and medicines
                      will be provided to all participants.
                    </p>
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold mb-3">Services Offered</h2>
                    <ul className="space-y-2 text-muted-foreground">
                        {services.map((service, index) => (
                           <DetailListItem key={index}>{service}</DetailListItem>
                        ))}
                         <DetailListItem>Free Basic Medicines</DetailListItem>
                         <DetailListItem>Health Education Sessions</DetailListItem>
                    </ul>
                  </div>
                   <div>
                    <h2 className="text-lg font-semibold mb-3">Health Conditions Covered</h2>
                        <div className="flex flex-wrap gap-2">
                        {healthConditions.map((condition, index) => (
                            <Badge key={index} variant="outline" className="bg-green-50 border-green-200 text-green-800">
                                {condition}
                            </Badge>
                        ))}
                        </div>
                   </div>
                   <div>
                        <h2 className="text-lg font-semibold mb-3">What to Bring</h2>
                        <ul className="space-y-2 text-muted-foreground">
                            <li className="flex items-start gap-2">
                               <ChevronRight className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                                <span>Bring Aadhaar Card or any Government ID</span>
                            </li>
                             <li className="flex items-start gap-2">
                               <ChevronRight className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                                <span>Previous medical reports (if any)</span>
                            </li>
                             <li className="flex items-start gap-2">
                               <ChevronRight className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                                <span>List of current medications</span>
                            </li>
                             <li className="flex items-start gap-2">
                               <ChevronRight className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                                <span>Empty stomach for blood tests (if required)</span>
                            </li>
                        </ul>
                   </div>
                </div>
              </TabsContent>
              <TabsContent value="location">
                 <div className="h-[300px] w-full rounded-lg overflow-hidden">
                    <ArogyaMap camps={[camp]} loading={false} />
                 </div>
              </TabsContent>
              <TabsContent value="doctors">
                <p className="text-muted-foreground">Information about participating doctors will be available here soon.</p>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
