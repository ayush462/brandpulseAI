import {
  Sparkles,
  Search,
  Users,
  Database,
  ChartNoAxesCombined,
  Target,
  Loader2,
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

import { useGenerateReport } from "@/hooks/useReports";


const agents = [
  {
    icon: Search,
    title: "Brand Research",
    description: "Collect brand and market intelligence.",
  },
  {
    icon: Users,
    title: "Competitor Discovery",
    description: "Identify relevant market competitors.",
  },
  {
    icon: Database,
    title: "Knowledge Retrieval",
    description: "Retrieve relevant historical knowledge.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Market Analysis",
    description: "Generate SWOT and market insights.",
  },
  {
    icon: Target,
    title: "Marketing Strategy",
    description: "Create actionable growth strategies.",
  },
];


const GenerateReportDialog = ({
  open,
  onOpenChange,
  brandId,
}) => {

  const generateMutation = useGenerateReport(brandId);

  const isPending = generateMutation.isPending;


  const handleGenerate = async () => {

    if (!brandId || isPending) return;

    try {

      await generateMutation.mutateAsync();

      onOpenChange(false);

    } catch {
      // Error handled by mutation hook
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

      <DialogContent className="sm:max-w-lg">

        <DialogHeader>

          <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10">

            <Sparkles className="size-6 text-primary" />

          </div>

          <DialogTitle>
            Generate AI Intelligence Report
          </DialogTitle>

          <DialogDescription>
            Launch our multi-agent AI workflow to generate
            comprehensive intelligence for your brand.
          </DialogDescription>

        </DialogHeader>


        {isPending ? (

          <div
            className="flex flex-col items-center justify-center gap-4 py-10 text-center"
            role="status"
          >

            <div className="relative flex size-24 items-center justify-center">

              <div className="absolute inset-0 rounded-full border-2 border-primary/20" />

              <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-primary" />

              <Sparkles className="size-10 animate-pulse text-primary" />

            </div>

            <h3 className="font-semibold">
              Generating your intelligence report...
            </h3>

            <p className="max-w-sm text-sm text-muted-foreground">
              Our AI agents are researching your brand,
              analyzing competitors and developing
              actionable marketing strategies.
            </p>

            <p className="text-xs text-muted-foreground">
              This may take several minutes.
              Please keep this page open.
            </p>

          </div>

        ) : (

          <div className="space-y-4 py-3">

            {agents.map((agent) => (

              <div
                key={agent.title}
                className="flex items-center gap-3"
              >

                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">

                  <agent.icon className="size-5" />

                </div>

                <div>

                  <h4 className="text-sm font-medium">
                    {agent.title}
                  </h4>

                  <p className="text-xs text-muted-foreground">
                    {agent.description}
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
            onClick={handleGenerate}
            disabled={isPending || !brandId}
          >

            {isPending ? (

              <>
                <Loader2 className="size-4 animate-spin" />
                Generating...
              </>

            ) : (

              <>
                <Sparkles className="size-4" />
                Generate Report
              </>

            )}

          </Button>

        </DialogFooter>

      </DialogContent>

    </Dialog>

  );

};

export default GenerateReportDialog;