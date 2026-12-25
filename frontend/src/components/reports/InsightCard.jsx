import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";


const InsightCard = ({
  title,
  description,
  icon: Icon,
  items = [],
}) => {

  const insights = Array.isArray(items)
    ? items
    : [];


  return (

    <Card className="h-full">

      <CardHeader>

        <div className="flex items-center gap-3">

          {Icon && (

            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">

              <Icon className="size-5 text-primary" />

            </div>

          )}

          <CardTitle>

            {title}

          </CardTitle>

        </div>

        {description && (

          <CardDescription>

            {description}

          </CardDescription>

        )}

      </CardHeader>


      <CardContent>

        {insights.length === 0 ? (

          <p className="text-sm text-muted-foreground">

            No insights available.

          </p>

        ) : (

          <div className="space-y-3">

            {insights.map((item, index) => (

              <div
                key={index}
                className="flex items-start gap-3 rounded-lg border p-3"
              >

                <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-medium">

                  {index + 1}

                </div>

                <p className="min-w-0 break-words text-sm leading-relaxed">

                  {item}

                </p>

              </div>

            ))}

          </div>

        )}

      </CardContent>

    </Card>

  );

};

export default InsightCard;