export default function PageHeader({
  title,
  description,
  children,
}) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

      <div>

        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h1>

        {description && (
          <p className="mt-1.5 text-sm text-muted-foreground">
            {description}
          </p>
        )}

      </div>

      {children && (
        <div className="flex shrink-0 items-center gap-2">
          {children}
        </div>
      )}

    </div>
  );
}