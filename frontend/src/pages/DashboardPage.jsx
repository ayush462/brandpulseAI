import {
  Building2,
  Users,
  Search,
  Target,
  ArrowUpRight,
  Plus,
  MessageSquare,
  Sparkles,
  ChartNoAxesCombined,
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
import { Skeleton } from "@/components/ui/skeleton";

import PageHeader from "@/components/common/PageHeader";

import { useAuthStore } from "@/store/auth.store.js";

import useActiveBrand from "@/hooks/useActiveBrand";
import { useBrands } from "@/hooks/useBrands";
import { useCompetitors } from "@/hooks/useCompetitors";


const actions = [
  {
    title: "Manage brands",
    description: "Create and manage your brands",
    icon: Building2,
    url: "/dashboard/brands",
  },
  {
    title: "Manage competitors",
    description: "Discover and track your competitors",
    icon: Users,
    url: "/dashboard/competitors",
  },
  {
    title: "Launch AI research",
    description: "Research your brand and market",
    icon: Search,
    url: "/dashboard/research",
  },
  {
    title: "View market analysis",
    description: "Explore SWOT and market insights",
    icon: ChartNoAxesCombined,
    url: "/dashboard/analysis",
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

  const { activeBrand } = useActiveBrand();

  const activeBrandId = activeBrand?.id;


  // Fetch brands

  const {
    data: brandsData,
    isPending: brandsLoading,
    isError: brandsError,
  } = useBrands();


  // Fetch competitors for active brand

  const {
    data: competitorsData,
    isPending: competitorsLoading,
    isError: competitorsError,
  } = useCompetitors(activeBrandId);


  // Normalize API responses

  const brands = Array.isArray(brandsData)
    ? brandsData
    : [];

  const competitors = Array.isArray(competitorsData)
    ? competitorsData
    : [];


  const firstName =
    user?.name?.trim().split(/\s+/)[0] || "User";


  const isCompetitorLoading =
    brandsLoading ||
    (!!activeBrandId && competitorsLoading);


  const competitorCount =
    brandsError || (activeBrandId && competitorsError)
      ? "—"
      : activeBrandId
        ? competitors.length
        : 0;


  // Workspace overview cards

  const stats = [
    {
      title: "Total Brands",
      icon: Building2,
      description: "Registered brands",
      value: brandsError ? "—" : brands.length,
      loading: brandsLoading,
      url: "/dashboard/brands",
    },
    {
      title: "Competitors",
      icon: Users,
      description: "Tracked competitors",
      value: competitorCount,
      loading: isCompetitorLoading,
      url: "/dashboard/competitors",
    },
    {
      title: "Research Reports",
      icon: Search,
      description: "Explore AI-powered brand research",
      action: "View research",
      url: "/dashboard/research",
    },
    {
      title: "Market Analysis",
      icon: ChartNoAxesCombined,
      description: "Explore SWOT and market insights",
      action: "View analysis",
      url: "/dashboard/analysis",
    },
    {
      title: "AI Strategies",
      icon: Target,
      description: "Explore actionable marketing plans",
      action: "View strategies",
      url: "/dashboard/strategy",
    },
  ];


  return (

    <div className="min-w-0 space-y-8">

      {/* Page Header */}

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


      {/* Active Brand */}

      <Card className="border-primary/20 bg-primary/5">

        <CardContent className="flex flex-wrap items-center gap-4 p-5">

          <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">

            <Building2 className="size-7" />

          </div>


          <div className="min-w-0 flex-1">

            <p className="text-xs font-medium text-muted-foreground">

              Active Brand

            </p>


            {brandsLoading ? (

              <div className="mt-2 space-y-2">

                <Skeleton className="h-6 w-32" />

                <Skeleton className="h-4 w-24" />

              </div>

            ) : (

              <>

                <h2 className="mt-1 truncate text-xl font-semibold">

                  {brandsError
                    ? "Brands unavailable"
                    : activeBrand?.name || "No Brand Selected"}

                </h2>


                <p className="mt-1 text-sm text-muted-foreground">

                  {brandsError
                    ? "Unable to load your brands."
                    : activeBrand
                      ? activeBrand.industry || "General"
                      : "Select a brand to start your AI workspace"}

                </p>


                {activeBrand?.website && (

                  <p className="mt-1 truncate text-xs text-muted-foreground">

                    {activeBrand.website}

                  </p>

                )}

              </>

            )}

          </div>


          <Link
            to="/dashboard/brands"
            className={buttonVariants({
              variant: "outline",
            })}
          >

            Manage Brands

            <ArrowUpRight className="size-4" />

          </Link>

        </CardContent>

      </Card>


      {/* Workspace Overview */}

      <section className="space-y-4">

        <div>

          <h2 className="text-lg font-semibold">

            Workspace overview

          </h2>

          <p className="mt-1 text-sm text-muted-foreground">

            {activeBrand
              ? `Manage your brand intelligence for ${activeBrand.name}.`
              : "Select a brand to explore your AI workspace."}

          </p>

        </div>


        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">

          {stats.map((stat) => (

            <Link
              key={stat.title}
              to={stat.url}
              className="group min-w-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >

              <Card className="h-full transition-all duration-200 group-hover:border-primary/40 group-hover:bg-muted/20 group-hover:shadow-sm">

                <CardContent className="flex h-full flex-col gap-4 p-5">

                  {/* Card Title and Icon */}

                  <div className="flex items-center justify-between gap-2">

                    <p className="text-sm font-medium text-muted-foreground">

                      {stat.title}

                    </p>

                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

                      <stat.icon className="size-4" />

                    </div>

                  </div>


                  {/* Count or Navigation Action */}

                  {stat.loading ? (

                    <Skeleton className="h-9 w-16" />

                  ) : stat.action ? (

                    <div className="flex min-h-9 items-center gap-2">

                      <p className="text-base font-semibold transition-colors group-hover:text-primary">

                        {stat.action}

                      </p>

                      <ArrowUpRight className="size-4 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />

                    </div>

                  ) : (

                    <p className="text-3xl font-semibold tracking-tight tabular-nums">

                      {stat.value}

                    </p>

                  )}


                  {/* Card Description */}

                  <div className="mt-auto flex items-center justify-between gap-2">

                    <p className="text-xs leading-relaxed text-muted-foreground">

                      {stat.description}

                    </p>


                    {!stat.action && (

                      <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />

                    )}

                  </div>

                </CardContent>

              </Card>

            </Link>

          ))}

        </div>


        {/* Statistics Error State */}

        {(brandsError ||
          (activeBrandId && competitorsError)) && (

          <p className="text-xs text-destructive">

            Some statistics could not be loaded.
            Please try refreshing the page.

          </p>

        )}

      </section>


      <div className="grid gap-5 xl:grid-cols-3">

        {/* Quick Actions */}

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


                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />

              </Link>

            ))}

          </CardContent>

        </Card>


        {/* AI Workspace */}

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

                {activeBrand
                  ? `${activeBrand.name} AI Assistant`
                  : "Your intelligent assistant"}

              </h3>


              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">

                {activeBrand
                  ? `Explore AI-powered research, market insights and actionable marketing strategies for ${activeBrand.name}.`
                  : "Select a brand to explore contextual research, insights and marketing strategies."}

              </p>


              <Link
                to={
                  activeBrand
                    ? "/dashboard/chat"
                    : "/dashboard/brands"
                }
                className={buttonVariants({
                  variant: "outline",
                  className: "mt-5",
                })}
              >

                {activeBrand ? (

                  <MessageSquare className="size-4" />

                ) : (

                  <Building2 className="size-4" />

                )}

                {activeBrand
                  ? "Open AI assistant"
                  : "Select a brand"}

              </Link>

            </div>

          </CardContent>

        </Card>

      </div>

    </div>

  );

}