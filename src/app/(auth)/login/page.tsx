
"use client";

import Link from "next/link";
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
import { HeartPulse, User, Building2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    
    // Default role for standard login
    const role = email.includes("panchayat") ? "Panchayat Member" : "Hospital/NGO";
    
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userRole", role);
    localStorage.setItem("userEmail", email);
    
    toast({
      title: "Login Successful",
      description: `Logged in as ${role}. Redirecting...`,
    });
    router.push("/dashboard");
  };

  const quickLogin = (role: "Panchayat Member" | "Hospital/NGO") => {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userRole", role);
    localStorage.setItem("userEmail", role === "Panchayat Member" ? "member@panchayat.gov.in" : "admin@hospital.org");
    
    toast({
      title: "Quick Login Successful",
      description: `Logged in as ${role}.`,
    });
    router.push("/dashboard");
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-sm">
      <Card className="mx-auto w-full">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
              <HeartPulse className="h-7 w-7 text-green-500" />
              Login to ArogyaPath
          </CardTitle>
          <CardDescription>
            Enter any email and password for the demo.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="member@panchayat.gov.in"
                required
                defaultValue="demo@user.com"
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="ml-auto inline-block text-sm underline">
                  Forgot your password?
                </Link>
              </div>
              <Input id="password" name="password" type="password" required defaultValue="password" />
            </div>
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="underline">
              Register
            </Link>
          </div>
        </CardContent>
      </Card>

      <Card className="mx-auto w-full border-dashed border-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Demo Quick Logins</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2">
          <Button variant="outline" className="justify-start gap-2" onClick={() => quickLogin("Panchayat Member")}>
            <User className="h-4 w-4 text-blue-500" />
            Login as Panchayat Member
          </Button>
          <Button variant="outline" className="justify-start gap-2" onClick={() => quickLogin("Hospital/NGO")}>
            <Building2 className="h-4 w-4 text-green-500" />
            Login as Hospital / NGO
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
