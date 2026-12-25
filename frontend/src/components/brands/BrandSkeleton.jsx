import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function BrandSkeleton() {

    return (

        <Card className="space-y-5 p-5">

            <div className="flex items-center gap-3">

                <Skeleton className="size-12 rounded-xl" />

                <div className="flex-1 space-y-2">

                    <Skeleton className="h-5 w-28" />

                    <Skeleton className="h-4 w-20" />

                </div>

            </div>

            <Skeleton className="h-4 w-full" />

            <Skeleton className="h-4 w-3/4" />

            <Skeleton className="h-4 w-1/2" />

            <Skeleton className="h-9 w-full" />

        </Card>
    );
}