import {
  LogOut,
  ShieldCheck,
  UserRound,
  Mail,
} from "lucide-react";

import { useNavigate } from "react-router";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import Logo from "@/components/common/Logo";

import ThemeSelector from "@/components/common/ThemeSelector";

import { useAuthStore } from "@/store/auth.store";

export default function DashboardPage() {
  const navigate = useNavigate();

  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();

    toast.success("Logged out successfully");

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <div className="min-h-screen bg-background">

      <header className="border-b">

        <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3">

          <Logo />

          <div className="flex items-center gap-3">

            <ThemeSelector />

            <Button
              variant="outline"
              onClick={handleLogout}
            >

              <LogOut className="size-4" />

              Logout

            </Button>

          </div>

        </div>

      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">

        <h1 className="text-3xl font-semibold tracking-tight">

          Welcome, {user?.name}

        </h1>

        <p className="mt-2 text-muted-foreground">

          Your intelligent marketing workspace.

        </p>

        <Card className="mt-8 max-w-md">

          <CardHeader>

            <div className="mb-3 flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">

              <ShieldCheck className="size-6" />

            </div>

            <CardTitle>
              Authentication successful
            </CardTitle>

            <CardDescription>

              Your session has been verified.

            </CardDescription>

          </CardHeader>

          <CardContent className="space-y-4">

            <div className="flex items-center gap-3 text-sm">

              <UserRound className="size-4 text-muted-foreground" />

              {user?.name}

            </div>

            <div className="flex items-center gap-3 text-sm">

              <Mail className="size-4 text-muted-foreground" />

              {user?.email}

            </div>

            <div className="rounded-lg bg-primary/10 p-3 text-sm text-primary">

              JWT authentication is working.

            </div>

          </CardContent>

        </Card>

      </main>

    </div>
  );
}