import { motion } from "motion/react";
import { Link } from "react-router";

import {
  ArrowRight,
  Sparkles,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import DashboardPreview from "./Dashboardpreview";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">

      {/* Background grid */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[48px_48px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      {/* Accent glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-100 w-150 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 md:pt-28">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl text-center"
        >

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary sm:text-sm">

            <Sparkles className="size-4" />

            Your intelligent marketing workspace

            <ChevronRight className="size-3" />

          </div>

          <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">

            Understand your market.

            <span className="mt-2 block text-primary">
              Outsmart the competition.
            </span>

          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">

            Research competitors, uncover market insights,
            and generate actionable marketing strategies
            with intelligent AI agents.

            Everything your brand needs, in one workspace.

          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">

            <Link to="/register">

              <Button size="lg" className="h-11 px-6">

                Get started

                <ArrowRight className="size-4" />

              </Button>

            </Link>

            <a href="#features">

              <Button
                variant="outline"
                size="lg"
                className="h-11 px-6"
              >
                Explore features
              </Button>

            </a>

          </div>

          <p className="mt-5 text-xs text-muted-foreground">

            AI research · Competitor intelligence · Marketing strategy

          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-16 max-w-5xl"
        >

          <DashboardPreview />

        </motion.div>

      </div>

    </section>
  );
}
