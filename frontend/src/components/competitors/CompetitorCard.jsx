import {
  Building2,
  Globe,
  Pencil,
  Trash2,
  Sparkles,
  UserRound,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const CompetitorCard = ({
  competitor,
  onEdit,
  onDelete,
}) => {
  const isAI = competitor.source === "ai";

  const getWebsiteUrl = (website) => {
    if (!website) return null;

    const value = website.trim();

    try {
      const url = new URL(
        /^https?:\/\//i.test(value)
          ? value
          : `https://${value}`
      );

      return ["http:", "https:"].includes(url.protocol)
        ? url.href
        : null;
    } catch {
      return null;
    }
  };

  const websiteUrl = getWebsiteUrl(competitor.website);

  return (
    <Card className="group transition-all hover:shadow-md">

      <CardHeader className="flex flex-row items-start gap-3">

        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-muted">
          <Building2 className="size-5" />
        </div>

        <div className="min-w-0 flex-1 space-y-1">

          <CardTitle className="truncate text-base">
            {competitor.name}
          </CardTitle>

          <Badge variant="secondary" className="gap-1">
            {isAI ? (
              <Sparkles className="size-3" />
            ) : (
              <UserRound className="size-3" />
            )}

            {isAI ? "AI Discovered" : "Manual"}
          </Badge>

        </div>

      </CardHeader>

      <CardContent className="space-y-4">

        <p className="min-h-12 line-clamp-3 text-sm text-muted-foreground">
          {competitor.description ||
            "No description available."}
        </p>

        {websiteUrl && (
          <a
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <Globe className="size-4 shrink-0" />

            <span className="truncate">
              {competitor.website}
            </span>
          </a>
        )}

        <div className="flex items-center justify-end gap-2 border-t pt-3">

          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(competitor)}
          >
            <Pencil className="size-3.5" />
            Edit
          </Button>

          <Button
            variant="ghost"
            size="icon"
            aria-label={`Delete ${competitor.name}`}
            className="text-destructive hover:text-destructive"
            onClick={() => onDelete(competitor)}
          >
            <Trash2 className="size-4" />
          </Button>

        </div>

      </CardContent>

    </Card>
  );
};

export default CompetitorCard;