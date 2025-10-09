"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  dashboardStats,
  campStatusOverview,
  topHealthIssues,
  recentCamps,
  districtPerformance,
} from "@/lib/data";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Building,
  Calendar,
  ChevronDown,
  Download,
  FileText,
  HeartPulse,
  Plus,
  Settings,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const statusColors = {
  upcoming: "bg-green-500",
  ongoing: "bg-blue-500",
  completed: "bg-gray-500",
};

const statusBadgeColors = {
    upcoming: "bg-green-100 text-green-800 border-green-200",
    ongoing: "bg-blue-100 text-blue-800 border-blue-200",
    completed: "bg-gray-100 text-gray-800 border-gray-200",
}

const statIcons = {
    totalCamps: <FileText className="h-6 w-6 text-green-500" />,
    activeCamps: <Activity className="h-6 w-6 text-blue-500" />,
    participants: <Users className="h-6 w-6 text-purple-500" />,
    hospitals: <Building className="h-6 w-6 text-orange-500" />,
}

export default function DashboardPage() {
  return (
    <div className="space-y-6 pb-24 md:pb-6">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">
                Dashboard
            </h1>
            <p className="text-muted-foreground">Health camp analytics and insights</p>
        </div>
        <Select defaultValue="this-month">
            <SelectTrigger className="w-[180px] hidden md:flex">
                <SelectValue placeholder="Filter date" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="this-month">This Month</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
                <SelectItem value="this-year">This Year</SelectItem>
            </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat) => (
            <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                {statIcons[stat.icon as keyof typeof statIcons]}
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
            </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Camp Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {campStatusOverview.map((item) => (
                <li key={item.status} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span
                      className={cn("h-3 w-3 rounded-full mr-3", statusColors[item.status])}
                    ></span>
                    <span className="capitalize text-muted-foreground">{item.status}</span>
                  </div>
                  <span className="font-bold">{item.count}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Top Health Issues</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topHealthIssues.map((issue) => (
                <div key={issue.name}>
                    <div className="flex justify-between items-center mb-1">
                        <p className="text-sm font-medium">{issue.name}</p>
                        <p className="text-sm font-bold">{issue.value}</p>
                    </div>
                    <Progress value={issue.progress} className="h-2" />
                </div>
            ))}
          </CardContent>
        </Card>
      </div>

       <Card>
          <CardHeader>
            <CardTitle>Recent Camps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             {recentCamps.map(camp => (
                <div key={camp.name} className="flex items-center justify-between">
                    <div>
                        <p className="font-semibold">{camp.name}</p>
                        <p className="text-sm text-muted-foreground">{camp.organization} - {camp.district}</p>
                    </div>
                    <div className="text-right">
                        <Badge className={cn("capitalize mb-1", statusBadgeColors[camp.status])} variant="outline">
                            {camp.status}
                        </Badge>
                        <p className="text-xs text-muted-foreground">{camp.date}</p>
                    </div>
                </div>
             ))}
             <Button variant="outline" className="w-full mt-4">View All Camps</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>District Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {districtPerformance.map((district) => (
                <div key={district.name} className="flex items-center justify-between">
                    <div>
                        <p className="font-semibold">{district.name}</p>
                        <p className="text-sm text-muted-foreground">{district.camps} camps</p>
                    </div>
                    <div className="text-right">
                        <p className="font-bold">{district.participants}</p>
                        <p className="text-sm text-muted-foreground">Participants</p>
                    </div>
                </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-2 md:hidden">
             <Button className="w-full bg-green-600 hover:bg-green-700">
                <Download className="mr-2 h-4 w-4" />
                Export Report
            </Button>
            <Button variant="outline" className="w-full">
                <Calendar className="mr-2 h-4 w-4" />
                Schedule Camp
            </Button>
            <Button variant="outline" className="w-full">
                <Settings className="mr-2 h-4 w-4" />
                Settings
            </Button>
        </div>
    </div>
  );
}
