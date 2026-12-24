import {
  Building2,
  Search,
  ChartNoAxesCombined,
  Target,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Building2,
    title: "Register your brand",
    description:
      "Provide your brand details, industry, website and marketing objectives.",
  },
  {
    number: "02",
    icon: Search,
    title: "Launch AI research",
    description:
      "Intelligent agents research your brand, competitors and relevant market information.",
  },
  {
    number: "03",
    icon: ChartNoAxesCombined,
    title: "Analyze your market",
    description:
      "AI processes collected information into structured and contextual market insights.",
  },
  {
    number: "04",
    icon: Target,
    title: "Generate your strategy",
    description:
      "Receive actionable recommendations and explore them with your AI assistant.",
  },
];

export default function Workflow() {
  return (
    <section
      id="workflow"
      className="scroll-mt-20 border-y bg-muted/20 py-20 sm:py-24"
    >

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-2xl text-center">

          <p className="text-sm font-medium text-primary">
            HOW IT WORKS
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            From brand data to intelligent decisions.
          </h2>

          <p className="mt-4 text-muted-foreground">
            A coordinated AI workflow that simplifies complex
            marketing research into four steps.
          </p>

        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative rounded-xl border bg-card p-6"
            >

              <div className="flex items-center justify-between">

                <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">

                  <step.icon className="size-5" />

                </div>

                <span className="text-3xl font-semibold text-muted-foreground/30">
                  {step.number}
                </span>

              </div>

              <h3 className="mt-5 font-semibold">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>

              {index !== steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border bg-background p-1 lg:block">

                  <ArrowRight className="size-4 text-primary" />

                </div>
              )}

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}