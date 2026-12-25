import { useState, useEffect } from "react";

import {
  Plus,
  Search,
  Users,
  AlertCircle,
  RefreshCw,
  Sparkles,
  Building2,
  Loader2,
} from "lucide-react";

import { useIsMutating } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

import PageHeader from "@/components/common/PageHeader";

import CompetitorCard from "@/components/competitors/CompetitorCard";
import CompetitorStats from "@/components/competitors/CompetitorStats";
import CompetitorForm from "@/components/competitors/CompetitorForm";
import DeleteCompetitorDialog from "@/components/competitors/DeleteCompetitorDialog";
import DiscoverCompetitorsDialog from "@/components/competitors/DiscoverCompetitorsDialog";

import useBrandStore from "@/store/brand.store.js";
import { useCompetitors } from "@/hooks/useCompetitors";

const filters = [
  { label: "All", value: "all" },
  { label: "AI Discovered", value: "ai" },
  { label: "Manual", value: "manual" },
];

const CompetitorsPage = () => {

  const activeBrandId = useBrandStore(
    (state) => state.activeBrandId
  );

  // Search and filter states

  const [search, setSearch] = useState("");
  const [source, setSource] = useState("all");

  // Dialog states

  const [formDialog, setFormDialog] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(null);
  const [discoverDialog, setDiscoverDialog] = useState(null);

  // Track AI discovery mutation

  const isDiscovering =
    useIsMutating({
      mutationKey: ["discover-competitors", activeBrandId],
      exact: true,
    }) > 0;

  // Fetch competitors

  const {
    data: competitors = [],
    isPending,
    isError,
    isFetching,
    refetch,
  } = useCompetitors(activeBrandId);

  // Reset page state when switching brands

  useEffect(() => {

    setFormDialog(null);
    setDeleteDialog(null);
    setDiscoverDialog(null);

    setSearch("");
    setSource("all");

  }, [activeBrandId]);

  // Search and filter competitors

  const searchTerm = search.trim().toLowerCase();

  const filteredCompetitors = competitors.filter(
    (competitor) => {

      const matchesSearch = [
        competitor.name,
        competitor.website,
        competitor.description,
      ].some((value) =>
        (value || "")
          .toLowerCase()
          .includes(searchTerm)
      );

      const matchesSource =
        source === "all" ||
        competitor.source === source;

      return matchesSearch && matchesSource;
    }
  );

  // Add competitor

  const handleAdd = () => {

    if (!activeBrandId) return;

    setFormDialog({
      brandId: activeBrandId,
      competitor: null,
    });

  };

  // Edit competitor

  const handleEdit = (competitor) => {

    if (!activeBrandId) return;

    setFormDialog({
      brandId: activeBrandId,
      competitor,
    });

  };

  // Delete competitor

  const handleDelete = (competitor) => {

    if (!activeBrandId) return;

    setDeleteDialog({
      brandId: activeBrandId,
      competitor,
    });

  };

  // AI competitor discovery

  const handleDiscover = () => {

    if (!activeBrandId || isDiscovering) return;

    setDiscoverDialog({
      brandId: activeBrandId,
    });

  };

  return (

    <div className="space-y-6">

      {/* Page Header */}

      <PageHeader
        title="Competitors"
        description="Discover, track and manage your brand's competitors."
      />

      {/* No Active Brand */}

      {!activeBrandId ? (

        <div className="flex min-h-80 flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-6 text-center">

          <Building2 className="size-10 text-muted-foreground" />

          <h3 className="font-semibold">
            No brand selected
          </h3>

          <p className="text-sm text-muted-foreground">
            Select or create a brand to manage competitors.
          </p>

        </div>

      ) : (

        <>

          {/* Actions */}

          <div className="flex flex-wrap items-center gap-2">

            <Button onClick={handleAdd}>

              <Plus className="size-4" />

              Add Competitor

            </Button>

            <Button
              variant="outline"
              onClick={handleDiscover}
              disabled={isDiscovering}
            >

              {isDiscovering ? (

                <Loader2 className="size-4 animate-spin" />

              ) : (

                <Sparkles className="size-4" />

              )}

              {isDiscovering
                ? "Discovering..."
                : "Discover with AI"}

            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => refetch()}
              disabled={isFetching}
              aria-label="Refresh competitors"
            >

              <RefreshCw
                className={`size-4 ${
                  isFetching ? "animate-spin" : ""
                }`}
              />

            </Button>

          </div>

          {/* AI Discovery Status */}

          {isDiscovering && (

            <div
              role="status"
              aria-live="polite"
              className="flex items-start gap-3 rounded-xl border bg-muted/40 p-4"
            >

              <Sparkles className="mt-0.5 size-5 shrink-0 animate-pulse text-primary" />

              <div className="space-y-1">

                <p className="text-sm font-medium">
                  AI competitor discovery in progress
                </p>

                <p className="text-xs text-muted-foreground">
                  BrandPulse AI is identifying relevant
                  competitors. Your competitor list will
                  update automatically after discovery.
                </p>

              </div>

            </div>

          )}

          {/* Loading State */}

          {isPending ? (

            <div className="space-y-6">

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                {[1, 2, 3].map((item) => (

                  <Skeleton
                    key={item}
                    className="h-32 rounded-xl"
                  />

                ))}

              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

                {[1, 2, 3].map((item) => (

                  <Skeleton
                    key={item}
                    className="h-56 rounded-xl"
                  />

                ))}

              </div>

            </div>

          ) : isError ? (

            /* Error State */

            <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-xl border p-6 text-center">

              <AlertCircle className="size-9 text-destructive" />

              <h3 className="font-semibold">
                Failed to load competitors
              </h3>

              <p className="text-sm text-muted-foreground">
                Something went wrong while fetching competitors.
              </p>

              <Button
                variant="outline"
                onClick={() => refetch()}
                disabled={isFetching}
              >
                Try Again
              </Button>

            </div>

          ) : (

            <>

              {/* Statistics */}

              <CompetitorStats
                competitors={competitors}
              />

              {/* Search and Filters */}

              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">

                <div className="relative w-full lg:max-w-sm">

                  <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    placeholder="Search competitors..."
                    aria-label="Search competitors"
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value)
                    }
                    className="pl-9"
                  />

                </div>

                <div className="flex flex-wrap items-center gap-2">

                  {filters.map((filter) => (

                    <Button
                      key={filter.value}
                      size="sm"
                      variant={
                        source === filter.value
                          ? "default"
                          : "outline"
                      }
                      onClick={() =>
                        setSource(filter.value)
                      }
                      aria-pressed={source === filter.value}
                    >

                      {filter.label}

                    </Button>

                  ))}

                </div>

              </div>

              {/* Empty State */}

              {filteredCompetitors.length === 0 ? (

                <div className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-6 text-center">

                  <div className="rounded-full bg-muted p-4">

                    <Users className="size-8 text-muted-foreground" />

                  </div>

                  <h3 className="font-semibold">

                    {competitors.length === 0
                      ? "No competitors yet"
                      : "No matching competitors"}

                  </h3>

                  <p className="max-w-sm text-sm text-muted-foreground">

                    {competitors.length === 0
                      ? "Add your first competitor manually or discover competitors using AI."
                      : "Try changing your search or selected filter."}

                  </p>

                  {competitors.length === 0 ? (

                    <div className="flex flex-wrap items-center justify-center gap-2">

                      <Button onClick={handleAdd}>

                        <Plus className="size-4" />

                        Add Competitor

                      </Button>

                      <Button
                        variant="outline"
                        onClick={handleDiscover}
                        disabled={isDiscovering}
                      >

                        {isDiscovering ? (

                          <Loader2 className="size-4 animate-spin" />

                        ) : (

                          <Sparkles className="size-4" />

                        )}

                        {isDiscovering
                          ? "Discovering..."
                          : "Discover with AI"}

                      </Button>

                    </div>

                  ) : (

                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearch("");
                        setSource("all");
                      }}
                    >

                      Clear Filters

                    </Button>

                  )}

                </div>

              ) : (

                <>

                  <p className="text-sm text-muted-foreground">

                    Showing {filteredCompetitors.length} of{" "}
                    {competitors.length} competitors

                  </p>

                  {/* Competitor Cards */}

                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

                    {filteredCompetitors.map(
                      (competitor) => (

                        <CompetitorCard
                          key={competitor.id}
                          competitor={competitor}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                        />

                      )
                    )}

                  </div>

                </>

              )}

            </>

          )}

        </>

      )}

      {/* Add / Edit Competitor Dialog */}

      {formDialog && (

        <CompetitorForm
          key={`${formDialog.brandId}-${formDialog.competitor?.id || "new"}`}
          open={formDialog.brandId === activeBrandId}
          brandId={formDialog.brandId}
          competitor={formDialog.competitor}
          onOpenChange={(open) => {

            if (!open) {

              setFormDialog((current) =>
                current === formDialog ? null : current
              );

            }

          }}
        />

      )}

      {/* Delete Competitor Dialog */}

      {deleteDialog && (

        <DeleteCompetitorDialog
          key={`${deleteDialog.brandId}-${deleteDialog.competitor.id}`}
          open={deleteDialog.brandId === activeBrandId}
          brandId={deleteDialog.brandId}
          competitor={deleteDialog.competitor}
          onOpenChange={(open) => {

            if (!open) {

              setDeleteDialog((current) =>
                current === deleteDialog ? null : current
              );

            }

          }}
        />

      )}

      {/* AI Competitor Discovery Dialog */}

      {discoverDialog && (

        <DiscoverCompetitorsDialog
          key={discoverDialog.brandId}
          open={discoverDialog.brandId === activeBrandId}
          brandId={discoverDialog.brandId}
          onOpenChange={(open) => {

            if (!open) {

              setDiscoverDialog((current) =>
                current === discoverDialog ? null : current
              );

            }

          }}
        />

      )}

    </div>

  );

};

export default CompetitorsPage;