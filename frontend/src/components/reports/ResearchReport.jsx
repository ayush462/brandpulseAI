import {
  FileText,
  Globe,
  Users,
  CheckCircle2,
  ExternalLink,
  CalendarDays,
  ChartNoAxesCombined,
  Target,
  ArrowUpRight,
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

import {
  getResearchContent,
  extractResearchSources,
} from "@/utils/research.utils.js";


const ResearchReport = ({ report }) => {

  const research = report?.research;

  const content = getResearchContent(research);

  const sources = extractResearchSources(research);

  const competitors = Array.isArray(report?.competitors)
    ? report.competitors
    : report?.competitors?.competitors || [];


  const stats = [

    {
      title: "Research Status",
      value: "Completed",
      icon: CheckCircle2,
      description: "Report successfully generated",
    },

    {
      title: "Research Sources",
      value: sources.length,
      icon: Globe,
      description: "Extracted source URLs",
    },

    {
      title: "Competitors",
      value: competitors.length,
      icon: Users,
      description: "Identified in this report",
    },

  ];


  return (

    <div className="space-y-6">

      {/* Report Information */}

      {report.created_at && (

        <div className="flex items-center gap-2 text-sm text-muted-foreground">

          <CalendarDays className="size-4" />

          Generated on{" "}

          {new Date(
            report.created_at
          ).toLocaleString()}

        </div>

      )}


      {/* Research Statistics */}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {stats.map((stat) => (

          <Card key={stat.title}>

            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">

              <CardTitle className="text-sm font-medium">

                {stat.title}

              </CardTitle>

              <stat.icon className="size-4 text-muted-foreground" />

            </CardHeader>

            <CardContent>

              <div className="text-2xl font-bold">

                {stat.value}

              </div>

              <p className="mt-1 text-xs text-muted-foreground">

                {stat.description}

              </p>

            </CardContent>

          </Card>

        ))}

      </div>


      {/* Research Content */}

      <Card>

        <CardHeader>

          <div className="flex items-center gap-2">

            <FileText className="size-5 text-primary" />

            <CardTitle>
              Brand Research Report
            </CardTitle>

          </div>

          <CardDescription>

            AI-generated brand insights, industry trends,
            target audience and growth opportunities.

          </CardDescription>

        </CardHeader>


        <CardContent>

          {typeof content === "string" && content ? (

            <MarkdownContent content={content} />

          ) : (

            <pre className="overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted p-4 text-xs">

              {JSON.stringify(research ?? {}, null, 2)}

            </pre>

          )}

        </CardContent>

      </Card>


      {/* Research Sources */}

      <Card>

        <CardHeader>

          <div className="flex items-center gap-2">

            <Globe className="size-5 text-primary" />

            <CardTitle>
              Research Sources
            </CardTitle>

          </div>

          <CardDescription>

            Reference URLs returned by the AI research agent.

          </CardDescription>

        </CardHeader>


        <CardContent className="space-y-3">

          {sources.length === 0 ? (

            <div className="rounded-lg border border-dashed p-6 text-center">

              <Globe className="mx-auto mb-3 size-8 text-muted-foreground" />

              <p className="text-sm text-muted-foreground">

                No source URLs were found in this report.

              </p>

            </div>

          ) : (

            sources.map((source, index) => (

              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
              >

                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-medium">

                  {index + 1}

                </div>

                <div className="min-w-0 flex-1">

                  <p className="truncate text-sm font-medium">

                    {source.domain}

                  </p>

                  <p className="truncate text-xs text-muted-foreground">

                    {source.url}

                  </p>

                </div>

                <ExternalLink className="size-4 shrink-0 text-muted-foreground" />

              </a>

            ))

          )}

        </CardContent>

      </Card>


      {/* Related Pages */}

      <div className="grid gap-4 md:grid-cols-2">

        <Card>

          <CardHeader>

            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">

              <ChartNoAxesCombined className="size-5 text-primary" />

            </div>

            <CardTitle>
              Market Analysis
            </CardTitle>

            <CardDescription>

              Explore SWOT analysis, market positioning,
              competitive advantages and opportunities.

            </CardDescription>

          </CardHeader>

          <CardContent>

            <Link
              to="/dashboard/analysis"
              className={buttonVariants({
                variant: "outline",
              })}
            >

              View Analysis

              <ArrowUpRight className="size-4" />

            </Link>

          </CardContent>

        </Card>


        <Card>

          <CardHeader>

            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">

              <Target className="size-5 text-primary" />

            </div>

            <CardTitle>
              AI Marketing Strategy
            </CardTitle>

            <CardDescription>

              Explore SEO, social media, customer acquisition
              and actionable marketing plans.

            </CardDescription>

          </CardHeader>

          <CardContent>

            <Link
              to="/dashboard/strategy"
              className={buttonVariants({
                variant: "outline",
              })}
            >

              View Strategy

              <ArrowUpRight className="size-4" />

            </Link>

          </CardContent>

        </Card>

      </div>

    </div>

  );

};

export default ResearchReport;