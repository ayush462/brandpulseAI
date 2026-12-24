import { motion } from "motion/react";

import {
  Activity,
  LayoutDashboard,
  Building2,
  Users,
  Search,
  ChartNoAxesCombined,
  Target,
  MessageSquare,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Globe,
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "My Brands", icon: Building2 },
  { name: "Competitors", icon: Users },
  { name: "AI Research", icon: Search },
  { name: "Market Analysis", icon: ChartNoAxesCombined },
  { name: "AI Strategy", icon: Target },
  { name: "AI Assistant", icon: MessageSquare },
];

const agents = [
  { name: "Research", icon: Globe },
  { name: "Competitors", icon: Users },
  { name: "Analysis", icon: ChartNoAxesCombined },
  { name: "Strategy", icon: Target },
];

export default function DashboardPreview() {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-2xl shadow-primary/5">

      {/* Browser header */}

      <div className="flex h-10 items-center justify-between border-b bg-muted/30 px-4">

        <div className="flex gap-1.5">

          <span className="size-2.5 rounded-full bg-red-400" />

          <span className="size-2.5 rounded-full bg-amber-400" />

          <span className="size-2.5 rounded-full bg-emerald-400" />

        </div>

        <span className="text-xs text-muted-foreground">
          BrandPulse Workspace
        </span>

        <div className="w-10" />

      </div>

      <div className="flex min-h-90">

        {/* Preview sidebar */}

        <aside className="hidden w-52 shrink-0 border-r bg-sidebar p-4 md:block">

          <div className="mb-6 flex items-center gap-2">

            <div className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">

              <Activity className="size-4" />

            </div>

            <span className="text-sm font-semibold">
              BrandPulse AI
            </span>

          </div>

          <div className="mb-3 text-xs text-muted-foreground">
            WORKSPACE
          </div>

          <div className="space-y-1">

            {navigation.map((item) => (
              <div
                key={item.name}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-xs ${
                  item.name === "AI Research"
                    ? "bg-primary/10 font-medium text-primary"
                    : "text-muted-foreground"
                }`}
              >

                <item.icon className="size-4" />

                {item.name}

              </div>
            ))}

          </div>

        </aside>

        {/* Preview main content */}

        <div className="min-w-0 flex-1 p-4 text-left sm:p-7">

          <div className="flex items-center justify-between">

            <div>

              <h3 className="text-lg font-semibold sm:text-xl">
                AI Research Pipeline
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                Transform brand data into actionable insights.
              </p>

            </div>

            <span className="hidden items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs text-primary sm:flex">

              <span className="size-1.5 animate-pulse rounded-full bg-primary" />

              AI Active

            </span>

          </div>

          {/* Summary cards */}

          <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">

            {[
              { name: "Competitors", value: "04" },
              { name: "AI Agents", value: "04" },
              { name: "Reports", value: "03" },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-lg border bg-background p-3 sm:p-4"
              >

                <p className="text-xs text-muted-foreground">
                  {item.name}
                </p>

                <p className="mt-2 text-xl font-semibold sm:text-2xl">
                  {item.value}
                </p>

              </div>
            ))}

          </div>

          {/* AI agent workflow */}

          <div className="mt-6 rounded-lg border bg-background p-4">

            <p className="mb-4 text-sm font-medium">
              Agent execution workflow
            </p>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

              {agents.map((agent, index) => (
                <motion.div
                  key={agent.name}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: index * 0.4,
                    duration: 0.5,
                  }}
                  className="relative flex flex-col items-center gap-2 rounded-lg border bg-card p-3"
                >

                  <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">

                    <agent.icon className="size-5" />

                  </div>

                  <span className="text-xs font-medium">
                    {agent.name}
                  </span>

                  <CheckCircle2 className="size-3.5 text-primary" />

                  {index !== agents.length - 1 && (
                    <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden size-4 -translate-y-1/2 text-muted-foreground lg:block" />
                  )}

                </motion.div>
              ))}

            </div>

          </div>

          {/* Result preview */}

          <div className="mt-4 flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-3">

            <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />

            <div>

              <p className="text-sm font-medium text-primary">
                AI strategy generated
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                Your personalized marketing recommendations
                are ready to explore.
              </p>

            </div>

          </div>

          <p className="mt-3 text-right text-[10px] text-muted-foreground">
            Illustrative workspace preview
          </p>

        </div>

      </div>

    </div>
  );
}