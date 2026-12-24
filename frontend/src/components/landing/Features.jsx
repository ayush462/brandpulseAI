import {
  Search,
  Users,
  ChartNoAxesCombined,
  Target,
  MessageSquare,
  Database,
} from "lucide-react";

import { motion } from "motion/react";

const features = [
  {
    icon: Search,
    title: "AI-powered research",
    description:
      "Automate brand research and gather relevant market information using intelligent research agents.",
  },
  {
    icon: Users,
    title: "Competitor intelligence",
    description:
      "Discover competitors, understand their positioning, and identify opportunities to differentiate your brand.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Market analysis",
    description:
      "Transform research into structured insights, market trends, strengths, weaknesses and opportunities.",
  },
  {
    icon: Target,
    title: "Marketing strategy",
    description:
      "Generate actionable SEO, social media, content marketing and customer acquisition strategies.",
  },
  {
    icon: MessageSquare,
    title: "Intelligent AI assistant",
    description:
      "Ask questions about your brand and receive contextual responses using your existing brand knowledge.",
  },
  {
    icon: Database,
    title: "Brand knowledge base",
    description:
      "Automatically index research and strategies for contextual retrieval using RAG and vector search.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-t py-20 sm:py-24"
    >

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-2xl text-center">

          <p className="text-sm font-medium text-primary">
            PLATFORM FEATURES
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything you need to grow smarter.
          </h2>

          <p className="mt-4 text-muted-foreground">
            From research to execution planning, intelligent tools
            designed to simplify your marketing workflow.
          </p>

        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: index * 0.06,
              }}
              className="group rounded-xl border bg-card p-6 transition-colors hover:border-primary/40"
            >

              <div className="mb-5 flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">

                <feature.icon className="size-5" />

              </div>

              <h3 className="text-lg font-semibold">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}