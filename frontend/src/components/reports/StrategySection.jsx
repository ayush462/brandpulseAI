import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import MarkdownContent from "@/components/common/MarkdownContent";


export const formatLabel = (value) => {

  return String(value)
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/^./, (char) => char.toUpperCase());

};


export const StrategyContent = ({ value }) => {

  if (value == null || value === "") {

    return (
      <p className="text-sm text-muted-foreground">
        No recommendations available.
      </p>
    );

  }


  if (Array.isArray(value)) {

    if (!value.length) {

      return (
        <p className="text-sm text-muted-foreground">
          No recommendations available.
        </p>
      );

    }

    return (

      <div className="space-y-3">

        {value.map((item, index) => (

          <div
            key={index}
            className="flex items-start gap-3 rounded-lg border p-3"
          >

            <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-medium">

              {index + 1}

            </div>

            <div className="min-w-0 flex-1">

              <StrategyContent value={item} />

            </div>

          </div>

        ))}

      </div>

    );

  }


  if (typeof value === "object") {

    return (

      <div className="space-y-4">

        {Object.entries(value).map(([key, item]) => (

          <div key={key} className="space-y-2">

            <h4 className="text-sm font-semibold">

              {formatLabel(key)}

            </h4>

            <StrategyContent value={item} />

          </div>

        ))}

      </div>

    );

  }


  return (

    <MarkdownContent content={String(value)} />

  );

};


const StrategySection = ({
  title,
  description,
  icon: Icon,
  data,
}) => {

  return (

    <Card className="h-full min-w-0">

      <CardHeader>

        <div className="flex items-center gap-3">

          {Icon && (

            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">

              <Icon className="size-5 text-primary" />

            </div>

          )}

          <CardTitle>{title}</CardTitle>

        </div>

        {description && (

          <CardDescription>

            {description}

          </CardDescription>

        )}

      </CardHeader>

      <CardContent>

        <StrategyContent value={data} />

      </CardContent>

    </Card>

  );

};

export default StrategySection;