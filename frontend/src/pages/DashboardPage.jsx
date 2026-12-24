import {
  Building2,
  Users,
  Search,
  Target,
  ArrowUpRight,
  Plus,
  MessageSquare,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { buttonVariants } from "@/components/ui/button";

import PageHeader from "@/components/common/PageHeader";

import { useAuthStore } from "@/store/auth.store";

const stats = [
  {
    title: "Total Brands",
    icon: Building2,
    description: "Registered brands",
  },
  {
    title: "Competitors",
    icon: Users,
    description: "Tracked competitors",
  },
  {
    title: "Research Reports",
    icon: Search,
    description: "Generated research",
  },
  {
    title: "AI Strategies",
    icon: Target,
    description: "Marketing strategies",
  },
];

const actions = [
  {
    title: "Manage brands",
    description: "Create and manage your brands",
    icon: Building2,
    url: "/dashboard/brands",
  },
  {
    title: "Launch AI research",
    description: "Research your brand and market",
    icon: Search,
    url: "/dashboard/research",
  },
  {
    title: "Generate strategy",
    description: "Create actionable marketing plans",
    icon: Target,
    url: "/dashboard/strategy",
  },
  {
    title: "Ask AI assistant",
    description: "Chat with your brand knowledge",
    icon: MessageSquare,
    url: "/dashboard/chat",
  },
];

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  const firstName =
    user?.name?.trim().split(/\s+/)[0] || "User";

  return (
    <div className="space-y-8">

      <PageHeader
        title={`Welcome back, ${firstName}`}
        description="Manage your brands and discover intelligent marketing insights."
      >

        <Link
          to="/dashboard/brands"
          className={buttonVariants()}
        >

          <Plus className="size-4" />

          Create brand

        </Link>

      </PageHeader>

      {/* Statistics */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((stat) => (
          <Card key={stat.title}>

            <CardContent className="space-y-3 p-5">

              <div className="flex items-center justify-between">

                <p className="text-sm font-medium text-muted-foreground">

                  {stat.title}

                </p>

                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">

                  <stat.icon className="size-4" />

                </div>

              </div>

              <p className="text-3xl font-semibold tracking-tight">

                —

              </p>

              <p className="text-xs text-muted-foreground">

                {stat.description}

              </p>

            </CardContent>

          </Card>
        ))}

      </div>

      <div className="grid gap-5 xl:grid-cols-3">

        {/* Quick actions */}

        <Card className="xl:col-span-2">

          <CardHeader>

            <CardTitle>
              Quick actions
            </CardTitle>

            <CardDescription>

              Access your most important marketing tools.

            </CardDescription>

          </CardHeader>

          <CardContent className="space-y-3">

            {actions.map((action) => (
              <Link
                key={action.title}
                to={action.url}
                className="group flex items-center gap-4 rounded-lg border p-4 transition-colors hover:border-primary/40 hover:bg-muted/30"
              >

                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

                  <action.icon className="size-5" />

                </div>

                <div className="min-w-0 flex-1">

                  <p className="text-sm font-medium">
                    {action.title}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {action.description}
                  </p>

                </div>

                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />

              </Link>
            ))}

          </CardContent>

        </Card>

        {/* AI workspace */}

        <Card>

          <CardHeader>

            <CardTitle>
              AI workspace
            </CardTitle>

            <CardDescription>
              Get started with BrandPulse AI.
            </CardDescription>

          </CardHeader>

          <CardContent>

            <div className="flex flex-col items-center rounded-xl border border-dashed px-4 py-10 text-center">

              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">

                <Sparkles className="size-6" />

              </div>

              <h3 className="mt-4 text-sm font-semibold">

                Your intelligent assistant

              </h3>

              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">

                Select a brand to explore contextual
                research, insights and marketing strategies.

              </p>

              <Link
                to="/dashboard/chat"
                className={buttonVariants({
                  variant: "outline",
                  className: "mt-5",
                })}
              >

                <MessageSquare className="size-4" />

                Open AI assistant

              </Link>

            </div>

          </CardContent>

        </Card>

      </div>

    </div>
  );
}