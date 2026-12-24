import { Outlet } from "react-router";

import {
  CheckCircle2,
  Sparkles,
  ArrowLeft,
} from "lucide-react";

import { Link } from "react-router";

import Logo from "@/components/common/Logo";
import ThemeSelector from "@/components/common/ThemeSelector";

const features = [
  "AI-powered brand research",
  "Intelligent competitor discovery",
  "Structured market analysis",
  "Personalized marketing strategies",
  "Context-aware AI assistant",
];

export default function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">

      {/* Left branding section */}

      <aside className="relative isolate hidden flex-col overflow-hidden border-r bg-muted/30 p-10 lg:flex">

        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[48px_48px] opacity-30" />

        <div className="pointer-events-none absolute left-0 top-1/3 -z-10 size-100 rounded-full bg-primary/15 blur-[120px]" />

        <Logo />

        <div className="my-auto max-w-lg">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-sm text-primary">

            <Sparkles className="size-4" />

            Intelligent marketing workspace

          </div>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">

            Intelligence for

            <span className="block text-primary">
              your next move.
            </span>

          </h1>

          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">

            Transform brand information into actionable
            marketing strategies with intelligent AI agents.

          </p>

          <div className="mt-8 space-y-4">

            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3"
              >

                <CheckCircle2 className="size-5 shrink-0 text-primary" />

                <span className="text-sm">
                  {feature}
                </span>

              </div>
            ))}

          </div>

        </div>

        <p className="text-xs text-muted-foreground">

          © {new Date().getFullYear()} BrandPulse AI.

        </p>

      </aside>

      {/* Right authentication section */}

      <div className="flex min-h-screen flex-col">

        <header className="flex items-center justify-between p-5 sm:p-8">

          <div className="lg:hidden">
            <Logo />
          </div>

          <Link
            to="/"
            className="hidden items-center gap-2 text-sm text-muted-foreground hover:text-foreground lg:flex"
          >

            <ArrowLeft className="size-4" />

            Back to home

          </Link>

          <ThemeSelector />

        </header>

        <main className="flex flex-1 items-center justify-center px-6 py-10">

          <div className="w-full max-w-sm">

            <Outlet />

          </div>

        </main>

        <footer className="p-6 text-center text-xs text-muted-foreground">

          Your intelligent brand workspace.

        </footer>

      </div>

    </div>
  );
}