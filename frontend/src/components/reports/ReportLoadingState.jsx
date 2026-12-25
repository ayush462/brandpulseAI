import { Skeleton } from "@/components/ui/skeleton";

const ReportLoadingState = () => {

  return (

    <div className="space-y-6">

      <Skeleton className="h-32 w-full rounded-xl" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

        {[1, 2, 3].map((item) => (

          <Skeleton
            key={item}
            className="h-32 rounded-xl"
          />

        ))}

      </div>

      <Skeleton className="h-64 w-full rounded-xl" />

      <div className="grid gap-4 md:grid-cols-2">

        <Skeleton className="h-48 rounded-xl" />

        <Skeleton className="h-48 rounded-xl" />

      </div>

    </div>

  );

};

export default ReportLoadingState;