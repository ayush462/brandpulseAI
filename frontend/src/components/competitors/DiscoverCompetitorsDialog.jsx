import {
  Sparkles,
  Loader2,
  Search,
  Database,
  ShieldCheck,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import {
  useDiscoverCompetitors,
} from "@/hooks/useCompetitors";


const features = [
  {
    icon: Search,
    title: "Market Research",
    description: "Identify relevant brands in your market.",
  },
  {
    icon: ShieldCheck,
    title: "Duplicate Detection",
    description: "Avoid adding existing competitors again.",
  },
  {
    icon: Database,
    title: "Automatic Storage",
    description: "Save discovered competitors to your workspace.",
  },
];


const DiscoverCompetitorsDialog = ({
  open,
  onOpenChange,
  brandId,
}) => {

  const discoverMutation =
    useDiscoverCompetitors(brandId);

  const isPending = discoverMutation.isPending;


  const handleDiscover = async () => {

    if (!brandId || isPending) return;

    try {

      await discoverMutation.mutateAsync();

      onOpenChange(false);

    } catch {
      // Error toast handled by mutation hook.
    }

  };


  return (

    <Dialog
      open={open}
      onOpenChange={(value) => {

        if (!isPending) {
          onOpenChange(value);
        }

      }}
    >

      <DialogContent className="sm:max-w-md">

        <DialogHeader>

          <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10">

            <Sparkles className="size-6 text-primary" />

          </div>

          <DialogTitle>
            Discover Competitors with AI
          </DialogTitle>

          <DialogDescription>
            Let BrandPulse AI identify relevant competitors
            for your selected brand.
          </DialogDescription>

        </DialogHeader>


        {isPending ? (

          <div
            className="flex flex-col items-center justify-center gap-4 py-10 text-center"
            role="status"
            aria-live="polite"
          >

            <div className="relative flex size-20 items-center justify-center">

              <div className="absolute inset-0 rounded-full border-2 border-primary/20" />

              <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-primary" />

              <Sparkles className="size-8 text-primary animate-pulse" />

            </div>

            <div className="space-y-2">

              <h3 className="font-semibold">
                Discovering competitors...
              </h3>

              <p className="text-sm text-muted-foreground">
                Our AI agent is researching your market
                and identifying relevant competitors.
              </p>

              <p className="text-xs text-muted-foreground">
                This may take a minute or two.
                Please keep this page open.
              </p>

            </div>

          </div>

        ) : (

          <div className="space-y-4 py-3">

            {features.map((feature) => (

              <div
                key={feature.title}
                className="flex items-start gap-3"
              >

                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">

                  <feature.icon className="size-5" />

                </div>

                <div className="space-y-1">

                  <h4 className="text-sm font-medium">
                    {feature.title}
                  </h4>

                  <p className="text-xs text-muted-foreground">
                    {feature.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        )}


        <DialogFooter>

          <Button
            variant="outline"
            disabled={isPending}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            onClick={handleDiscover}
            disabled={isPending || !brandId}
          >

            {isPending ? (

              <>
                <Loader2 className="size-4 animate-spin" />
                Discovering...
              </>

            ) : (

              <>
                <Sparkles className="size-4" />
                Start Discovery
              </>

            )}

          </Button>

        </DialogFooter>

      </DialogContent>

    </Dialog>

  );

};

export default DiscoverCompetitorsDialog;