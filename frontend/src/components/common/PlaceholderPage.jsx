import PageHeader from "./PageHeader";

export default function PlaceholderPage({
  title,
  description,
  icon: Icon,
}) {
  return (
    <div className="space-y-6">

      <PageHeader
        title={title}
        description={description}
      />

      <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed bg-card p-8 text-center">

        {Icon && (
          <div className="flex size-14 items-center justify-center rounded-xl bg-primary/10 text-primary">

            <Icon className="size-7" />

          </div>
        )}

        <h2 className="mt-5 text-lg font-semibold">

          {title}

        </h2>

        <p className="mt-2 max-w-sm text-sm text-muted-foreground">

          This workspace will be connected to your
          BrandPulse backend in the upcoming phase.

        </p>

      </div>

    </div>
  );
}