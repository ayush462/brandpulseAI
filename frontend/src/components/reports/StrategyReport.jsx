import {
  Search,
  Share2,
  FileText,
  Target,
  Users,
  Eye,
  AlertTriangle,
  CalendarDays,
  Sparkles,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { buttonVariants } from "@/components/ui/button";

import StrategySection from "./StrategySection";

import ActionPlan from "./ActionPlan";

import KPICard from "./KPICard";


const StrategyReport = ({ report }) => {

  const strategy = report?.strategy;


  if (!strategy || typeof strategy !== "object") {

    return (

      <div className="rounded-xl border border-dashed p-8 text-center">

        <Target className="mx-auto mb-3 size-10 text-muted-foreground" />

        <h3 className="font-semibold">

          Strategy unavailable

        </h3>

        <p className="mt-2 text-sm text-muted-foreground">

          Generate a new intelligence report to access
          actionable marketing strategies.

        </p>

      </div>

    );

  }


  // Support common field-name variations

  const sections = [

    {
      title: "SEO Strategy",

      description:
        "Improve organic search visibility and rankings.",

      icon: Search,

      data:
        strategy.seoStrategy ??
        strategy.seo,
    },

    {
      title: "Social Media Strategy",

      description:
        "Platform-specific social media recommendations.",

      icon: Share2,

      data:
        strategy.socialMediaStrategy ??
        strategy.socialMedia ??
        strategy.socialStrategy,
    },

    {
      title: "Content Marketing",

      description:
        "Content ideas to attract and engage customers.",

      icon: FileText,

      data:
        strategy.contentIdeas ??
        strategy.contentMarketingIdeas ??
        strategy.contentMarketing,
    },

    {
      title: "Competitor Differentiation",

      description:
        "Position your brand uniquely in the market.",

      icon: Target,

      data:
        strategy.competitorDifferentiation ??
        strategy.differentiation,
    },

    {
      title: "Customer Acquisition",

      description:
        "Attract and convert potential customers.",

      icon: Users,

      data:
        strategy.customerAcquisition ??
        strategy.acquisitionStrategy,
    },

    {
      title: "Brand Visibility",

      description:
        "Increase awareness and strengthen brand presence.",

      icon: Eye,

      data:
        strategy.brandVisibility ??
        strategy.brandVisibilityImprovements ??
        strategy.visibilityStrategy,
    },

  ];


  const actionPlan =
    strategy.actionPlan ??
    strategy.fourWeekActionPlan ??
    strategy.fourWeekPlan;


  const kpis =
    strategy.kpis ??
    strategy.KPIs ??
    strategy.keyPerformanceIndicators;


  const assumptions =
    strategy.assumptions ??
    strategy.limitations;


  return (

    <div className="min-w-0 space-y-6">

      {/* Report Date */}

      {report.created_at && (

        <div className="flex items-center gap-2 text-sm text-muted-foreground">

          <CalendarDays className="size-4" />

          Generated on{" "}

          {new Date(
            report.created_at
          ).toLocaleString()}

        </div>

      )}


      {/* Strategy Introduction */}

      <Card className="bg-primary/5">

        <CardContent className="flex items-start gap-4 p-6">

          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">

            <Sparkles className="size-6 text-primary" />

          </div>

          <div className="space-y-2">

            <h2 className="text-lg font-semibold">

              Your AI Marketing Strategy

            </h2>

            <p className="text-sm leading-relaxed text-muted-foreground">

              Personalized marketing recommendations
              generated from your brand research,
              competitor intelligence and structured
              market analysis.

            </p>

          </div>

        </CardContent>

      </Card>


      {/* Marketing Strategies */}

      <section className="space-y-4">

        <div>

          <h2 className="text-xl font-semibold tracking-tight">

            Growth Strategies

          </h2>

          <p className="mt-1 text-sm text-muted-foreground">

            Actionable recommendations across
            key marketing channels.

          </p>

        </div>


        <div className="grid gap-4 xl:grid-cols-2">

          {sections.map((section) => (

            <StrategySection

              key={section.title}

              title={section.title}

              description={section.description}

              icon={section.icon}

              data={section.data}

            />

          ))}

        </div>

      </section>


      {/* Four-Week Roadmap */}

      <ActionPlan plan={actionPlan} />


      {/* Performance Metrics */}

      <KPICard kpis={kpis} />


      {/* Assumptions */}

      <StrategySection

        title="Strategy Assumptions"

        description="Important assumptions and uncertainties behind these recommendations."

        icon={AlertTriangle}

        data={assumptions}

      />


      {/* AI Assistant Navigation */}

      <Card className="bg-muted/30">

        <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">

          <div className="flex items-start gap-3">

            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">

              <MessageSquare className="size-5 text-primary" />

            </div>

            <div className="space-y-1">

              <h3 className="font-semibold">

                Need a more personalized strategy?

              </h3>

              <p className="text-sm text-muted-foreground">

                Ask the AI Assistant to refine your
                strategy, generate content or explore
                new marketing opportunities.

              </p>

            </div>

          </div>

          <Link

            to="/dashboard/chat"

            className={buttonVariants()}

          >

            Open AI Assistant

            <ArrowUpRight className="size-4" />

          </Link>

        </CardContent>

      </Card>

    </div>

  );

};

export default StrategyReport;