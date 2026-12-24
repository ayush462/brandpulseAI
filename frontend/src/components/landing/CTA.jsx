import { Link } from "react-router";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section
      id="about"
      className="scroll-mt-20 px-4 py-20 sm:px-6"
    >

      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-2xl border bg-card px-6 py-16 text-center sm:py-20">

        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 size-100 -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />

        <div className="mx-auto mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">

          <Sparkles className="size-6" />

        </div>

        <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">

          Your next marketing decision starts here.

        </h2>

        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">

          Spend less time researching and more time growing.
          Let BrandPulse AI transform your brand information
          into meaningful insights.

        </p>

        <Link
          to="/register"
          className="mt-8 inline-block"
        >

          <Button size="lg" className="h-11 px-6">

            Get started with BrandPulse

            <ArrowRight className="size-4" />

          </Button>

        </Link>

      </div>

    </section>
  );
}