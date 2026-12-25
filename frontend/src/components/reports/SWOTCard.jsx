import {
  TrendingUp,
  TrendingDown,
  Lightbulb,
  ShieldAlert,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";


const config = {

  strengths: {
    title: "Strengths",
    icon: TrendingUp,
    color: "text-green-600 dark:text-green-400",
    background: "bg-green-500/10",
    border: "border-green-500/20",
    dot: "bg-green-500",
  },

  weaknesses: {
    title: "Weaknesses",
    icon: TrendingDown,
    color: "text-red-600 dark:text-red-400",
    background: "bg-red-500/10",
    border: "border-red-500/20",
    dot: "bg-red-500",
  },

  opportunities: {
    title: "Opportunities",
    icon: Lightbulb,
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-500/10",
    border: "border-blue-500/20",
    dot: "bg-blue-500",
  },

  threats: {
    title: "Threats",
    icon: ShieldAlert,
    color: "text-amber-600 dark:text-amber-400",
    background: "bg-amber-500/10",
    border: "border-amber-500/20",
    dot: "bg-amber-500",
  },

};


const SWOTCard = ({ type, items = [] }) => {

  const data = config[type];

  if (!data) return null;

  const Icon = data.icon;

  const insights = Array.isArray(items) ? items : [];


  return (

    <Card className={`h-full ${data.border}`}>

      <CardHeader>

        <div className="flex items-center gap-3">

          <div
            className={`flex size-10 items-center justify-center rounded-lg ${data.background}`}
          >

            <Icon className={`size-5 ${data.color}`} />

          </div>

          <CardTitle className={data.color}>

            {data.title}

          </CardTitle>

        </div>

      </CardHeader>


      <CardContent>

        {insights.length === 0 ? (

          <p className="text-sm text-muted-foreground">

            No findings available.

          </p>

        ) : (

          <ul className="space-y-3">

            {insights.map((item, index) => (

              <li
                key={index}
                className="flex items-start gap-3"
              >

                <span
                  className={`mt-2 size-2 shrink-0 rounded-full ${data.dot}`}
                />

                <span className="text-sm leading-relaxed">

                  {item}

                </span>

              </li>

            ))}

          </ul>

        )}

      </CardContent>

    </Card>

  );

};

export default SWOTCard;