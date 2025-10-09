import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { camps } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function CampsPage() {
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
            {camps.map((camp) => (
              <TableRow key={camp.id}>
                <TableCell className="font-medium">{camp.name}</TableCell>
                <TableCell>{camp.organization}</TableCell>
                <TableCell>{camp.district}</TableCell>
                <TableCell>{new Date(camp.date).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge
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
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
