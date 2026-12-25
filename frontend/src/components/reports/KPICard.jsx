import { ChartNoAxesCombined } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import {
  StrategyContent,
  formatLabel,
} from "./StrategySection";


const KPICard = ({ kpis }) => {

  const metrics = Array.isArray(kpis)

    ? kpis.map((item, index) => ({

        title:
          item?.metric ||
          item?.name ||
          `KPI ${index + 1}`,

        value: item,

      }))

    : kpis && typeof kpis === "object"

      ? Object.entries(kpis).map(([key, value]) => ({

          title: formatLabel(key),

          value,

        }))

      : [];


  return (

    <Card>

      <CardHeader>

        <div className="flex items-center gap-3">

          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">

            <ChartNoAxesCombined className="size-5 text-primary" />

          </div>

          <CardTitle>

            Key Performance Indicators

          </CardTitle>

        </div>

        <CardDescription>

          AI-recommended targets for measuring
          marketing effectiveness and growth.

        </CardDescription>

      </CardHeader>


      <CardContent>

        {metrics.length === 0 ? (

          <StrategyContent value={kpis} />

        ) : (

          <div className="grid gap-4 sm:grid-cols-2">

            {metrics.map((metric, index) => (

              <div
                key={index}
                className="min-w-0 space-y-3 rounded-xl border bg-muted/20 p-4"
              >

                <div className="flex items-center justify-between gap-2">

                  <h3 className="text-sm font-semibold">

                    {metric.title}

                  </h3>

                  <ChartNoAxesCombined className="size-4 shrink-0 text-muted-foreground" />

                </div>

                <StrategyContent
                  value={metric.value}
                />

              </div>

            ))}

          </div>

        )}

        <p className="mt-4 text-xs text-muted-foreground">

          These are suggested performance targets,
          not live analytics or measured results.

        </p>

      </CardContent>

    </Card>

  );

};

export default KPICard;