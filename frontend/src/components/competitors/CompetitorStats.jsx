import {
  Users,
  Sparkles,
  UserRound,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

const CompetitorStats = ({ competitors = [] }) => {

  const stats = [
    {
      title: "Total Competitors",
      value: competitors.length,
      icon: Users,
      description: "Tracked competitors",
    },
    {
      title: "AI Discovered",
      value: competitors.filter(
        (item) => item.source === "ai"
      ).length,
      icon: Sparkles,
      description: "Discovered by AI agents",
    },
    {
      title: "Manually Added",
      value: competitors.filter(
        (item) => item.source === "manual"
      ).length,
      icon: UserRound,
      description: "Added by your team",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

      {stats.map((stat) => (

        <Card key={stat.title}>

          <CardContent className="space-y-3 pt-6">

            <div className="flex items-center justify-between">

              <p className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </p>

              <stat.icon className="size-5 text-muted-foreground" />

            </div>

            <div className="text-3xl font-bold">
              {stat.value}
            </div>

            <p className="text-xs text-muted-foreground">
              {stat.description}
            </p>

          </CardContent>

        </Card>

      ))}

    </div>
  );
};

export default CompetitorStats;