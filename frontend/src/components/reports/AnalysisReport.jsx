import {
  FileText,
  Target,
  Users,
  Award,
  Search,
  AlertTriangle,
  CalendarDays,
  ArrowUpRight,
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

import MarkdownContent from "@/components/common/MarkDownContent";

import SWOTCard from "./SWOTCard";

import InsightCard from "./InsightCard";


const AnalysisReport = ({ report }) => {

  const analysis = report?.analysis;


  if (!analysis || typeof analysis !== "object") {

    return (

      <div className="rounded-xl border border-dashed p-8 text-center">

        <ChartNoAxesCombined className="mx-auto mb-3 size-10 text-muted-foreground" />

        <h3 className="font-semibold">

          Analysis unavailable

        </h3>

        <p className="mt-2 text-sm text-muted-foreground">

          Generate a new intelligence report to access
          structured market analysis.

        </p>

      </div>

    );

  }


  const {
    summary,
    positioning,
    swot,
    competitiveAdvantages,
    marketGaps,
    targetAudience,
    limitations,
  } = analysis;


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


      {/* Executive Summary */}

      <Card>

        <CardHeader>

          <div className="flex items-center gap-3">

            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">

              <FileText className="size-5 text-primary" />

            </div>

            <CardTitle>

              Executive Summary

            </CardTitle>

          </div>

          <CardDescription>

            High-level overview of your brand's
            market position and performance.

          </CardDescription>

        </CardHeader>

        <CardContent>

          <MarkdownContent
            content={summary || "No summary available."}
          />

        </CardContent>

      </Card>


      {/* Market Positioning */}

      <Card>

        <CardHeader>

          <div className="flex items-center gap-3">

            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">

              <Target className="size-5 text-primary" />

            </div>

            <CardTitle>

              Market Positioning

            </CardTitle>

          </div>

          <CardDescription>

            How your brand is positioned relative
            to competitors and customers.

          </CardDescription>

        </CardHeader>

        <CardContent>

          <MarkdownContent
            content={positioning || "No positioning data available."}
          />

        </CardContent>

      </Card>


      {/* SWOT Analysis */}

      <section className="space-y-4">

        <div>

          <h2 className="text-xl font-semibold tracking-tight">

            SWOT Analysis

          </h2>

          <p className="mt-1 text-sm text-muted-foreground">

            Understand internal capabilities and
            external market conditions.

          </p>

        </div>


        <div className="grid gap-4 md:grid-cols-2">

          <SWOTCard
            type="strengths"
            items={swot?.strengths}
          />

          <SWOTCard
            type="weaknesses"
            items={swot?.weaknesses}
          />

          <SWOTCard
            type="opportunities"
            items={swot?.opportunities}
          />

          <SWOTCard
            type="threats"
            items={swot?.threats}
          />

        </div>

      </section>


      {/* Competitive Intelligence */}

      <div className="grid gap-4 lg:grid-cols-2">

        <InsightCard

          title="Competitive Advantages"

          description="Key factors differentiating your brand."

          icon={Award}

          items={competitiveAdvantages}

        />

        <InsightCard

          title="Market Gaps"

          description="Unaddressed customer needs and opportunities."

          icon={Search}

          items={marketGaps}

        />

      </div>


      {/* Target Audience */}

      <Card>

        <CardHeader>

          <div className="flex items-center gap-3">

            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">

              <Users className="size-5 text-primary" />

            </div>

            <CardTitle>

              Target Audience

            </CardTitle>

          </div>

          <CardDescription>

            Customer segments and characteristics
            identified by the analysis agent.

          </CardDescription>

        </CardHeader>

        <CardContent>

          <MarkdownContent
            content={targetAudience || "No audience information available."}
          />

        </CardContent>

      </Card>


      {/* Analysis Limitations */}

      <InsightCard

        title="Analysis Limitations"

        description="Information gaps and uncertainties identified by the AI agent."

        icon={AlertTriangle}

        items={limitations}

      />


      {/* Strategy Navigation */}

      <Card className="bg-muted/30">

        <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">

          <div className="space-y-1">

            <h3 className="font-semibold">

              Turn insights into action

            </h3>

            <p className="text-sm text-muted-foreground">

              Explore AI-generated marketing strategies
              based on this market analysis.

            </p>

          </div>

          <Link

            to="/dashboard/strategy"

            className={buttonVariants()}

          >

            View AI Strategy

            <ArrowUpRight className="size-4" />

          </Link>

        </CardContent>

      </Card>

    </div>

  );

};

export default AnalysisReport;
