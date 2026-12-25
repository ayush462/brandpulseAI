import { useState, useEffect } from "react";

import {
  Sparkles,
  Building2,
  RefreshCw,
  AlertCircle,
  Loader2,
} from "lucide-react";

import { useIsMutating } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";

import PageHeader from "@/components/common/PageHeader";

import GenerateReportDialog from "@/components/reports/GenerateReportDialog";

import ReportEmptyState from "@/components/reports/ReportEmptyState";

import ReportLoadingState from "@/components/reports/ReportLoadingState";

import AnalysisReport from "@/components/reports/AnalysisReport";

import useBrandStore from "@/store/brand.store.js";

import { useLatestReport } from "@/hooks/useReports";


const AnalysisPage = () => {

  const activeBrandId = useBrandStore(
    (state) => state.activeBrandId
  );

  const [generateDialog, setGenerateDialog] =
    useState(null);


  // Fetch shared report

  const {
    data: report,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useLatestReport(activeBrandId);


  // Track global report generation

  const isGenerating = useIsMutating({

    mutationKey: ["generate-report", activeBrandId],

    exact: true,

  }) > 0;


  useEffect(() => {

    setGenerateDialog(null);

  }, [activeBrandId]);


  const handleGenerate = () => {

    if (!activeBrandId || isGenerating) return;

    setGenerateDialog({
      brandId: activeBrandId,
    });

  };


  return (

    <div className="min-w-0 space-y-6">

      <PageHeader

        title="Market Analysis"

        description="Explore AI-powered market positioning, SWOT analysis and competitive intelligence."

      />


      {/* No Brand Selected */}

      {!activeBrandId ? (

        <div className="flex min-h-80 flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-6 text-center">

          <Building2 className="size-10 text-muted-foreground" />

          <h3 className="font-semibold">

            No brand selected

          </h3>

          <p className="text-sm text-muted-foreground">

            Select or create a brand to access
            market analysis.

          </p>

        </div>

      ) : (

        <>

          {/* Actions */}

          <div className="flex flex-wrap items-center gap-2">

            <Button

              onClick={handleGenerate}

              disabled={isGenerating}

            >

              {isGenerating ? (

                <Loader2 className="size-4 animate-spin" />

              ) : (

                <Sparkles className="size-4" />

              )}

              {isGenerating
                ? "Generating..."
                : report
                  ? "Generate New Report"
                  : "Generate AI Report"}

            </Button>


            <Button

              variant="ghost"

              size="icon"

              disabled={isFetching}

              onClick={() => refetch()}

              aria-label="Refresh analysis"

            >

              <RefreshCw

                className={`size-4 ${
                  isFetching ? "animate-spin" : ""
                }`}

              />

            </Button>

          </div>


          {/* Generation Status */}

          {isGenerating && (

            <div

              role="status"

              className="flex items-start gap-3 rounded-xl border bg-muted/40 p-4"

            >

              <Sparkles className="size-5 shrink-0 animate-pulse text-primary" />

              <div className="space-y-1">

                <p className="text-sm font-medium">

                  AI workflow in progress

                </p>

                <p className="text-xs text-muted-foreground">

                  Market analysis will update
                  automatically after report generation.

                </p>

              </div>

            </div>

          )}


          {/* Loading State */}

          {isPending ? (

            <ReportLoadingState />

          ) : isError && !report ? (

            /* Error State */

            <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-xl border p-6 text-center">

              <AlertCircle className="size-9 text-destructive" />

              <h3 className="font-semibold">

                Failed to load analysis

              </h3>

              <p className="text-sm text-muted-foreground">

                Unable to retrieve your market analysis.

              </p>

              <Button

                variant="outline"

                onClick={() => refetch()}

                disabled={isFetching}

              >

                {isFetching && (

                  <Loader2 className="size-4 animate-spin" />

                )}

                Try Again

              </Button>

            </div>

          ) : !report ? (

            /* Empty State */

            <ReportEmptyState

              onGenerate={handleGenerate}

              isGenerating={isGenerating}

            />

          ) : (

            /* Analysis Dashboard */

            <>

              {isError && (

                <div

                  role="alert"

                  className="flex items-center gap-2 rounded-lg border border-destructive/30 p-3 text-sm text-destructive"

                >

                  <AlertCircle className="size-4 shrink-0" />

                  Failed to refresh analysis.
                  Showing the previously loaded report.

                </div>

              )}

              <AnalysisReport report={report} />

            </>

          )}

        </>

      )}


      {/* Generate Report Dialog */}

      {generateDialog && (

        <GenerateReportDialog

          key={generateDialog.brandId}

          open={
            generateDialog.brandId === activeBrandId
          }

          brandId={generateDialog.brandId}

          onOpenChange={(open) => {

            if (!open) {

              setGenerateDialog((current) =>

                current === generateDialog
                  ? null
                  : current

              );

            }

          }}

        />

      )}

    </div>

  );

};

export default AnalysisPage;