import { CalendarDays } from "lucide-react";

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


const ActionPlan = ({ plan }) => {

  const weeks = Array.isArray(plan)

    ? plan.map((item, index) => ({

        title: `Week ${index + 1}`,

        content: item,

      }))

    : plan && typeof plan === "object"

      ? Object.entries(plan).map(([key, value]) => ({

          title: formatLabel(key),

          content: value,

        }))

      : [];


  return (

    <Card>

      <CardHeader>

        <div className="flex items-center gap-3">

          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">

            <CalendarDays className="size-5 text-primary" />

          </div>

          <CardTitle>

            Four-Week Action Plan

          </CardTitle>

        </div>

        <CardDescription>

          A step-by-step roadmap for implementing
          your AI-generated marketing strategy.

        </CardDescription>

      </CardHeader>


      <CardContent>

        {weeks.length === 0 ? (

          <StrategyContent value={plan} />

        ) : (

          <div>

            {weeks.map((week, index) => (

              <div
                key={index}
                className="relative flex gap-4 pb-8 last:pb-0"
              >

                {index !== weeks.length - 1 && (

                  <div className="absolute bottom-0 left-[19px] top-10 w-px bg-border" />

                )}


                <div className="z-10 flex size-10 shrink-0 items-center justify-center rounded-full border bg-background font-semibold">

                  {index + 1}

                </div>


                <div className="min-w-0 flex-1 space-y-3">

                  <h3 className="pt-2 font-semibold">

                    {week.title}

                  </h3>

                  <div className="rounded-xl border bg-muted/20 p-4">

                    <StrategyContent
                      value={week.content}
                    />

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </CardContent>

    </Card>

  );

};

export default ActionPlan;