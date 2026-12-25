import {
  FileText,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";


const ReportEmptyState = ({
  onGenerate,
  isGenerating = false,
}) => {

  return (

    <div className="flex min-h-96 flex-col items-center justify-center gap-4 rounded-xl border border-dashed p-6 text-center">

      <div className="flex size-16 items-center justify-center rounded-2xl bg-muted">

        <FileText className="size-8 text-muted-foreground" />

      </div>

      <h3 className="text-lg font-semibold">
        No intelligence report yet
      </h3>

      <p className="max-w-md text-sm text-muted-foreground">
        Generate your first AI intelligence report to
        unlock brand research, market analysis and
        actionable marketing strategies.
      </p>

      <Button
        onClick={onGenerate}
        disabled={isGenerating}
      >

        <Sparkles className="size-4" />

        {isGenerating
          ? "Generating Report..."
          : "Generate AI Report"}

      </Button>

    </div>

  );

};

export default ReportEmptyState;