import { useEffect } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Loader2 } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { competitorSchema } from "@/schemas/competitor.schema.js";

import {
  useCreateCompetitor,
  useUpdateCompetitor,
} from "@/hooks/useCompetitors";


const defaultValues = {
  name: "",
  website: "",
  description: "",
};


const CompetitorForm = ({
  open,
  onOpenChange,
  brandId,
  competitor = null,
}) => {

  const isEditing = Boolean(competitor);

  const createMutation = useCreateCompetitor(brandId);

  const updateMutation = useUpdateCompetitor(brandId);

  const isPending =
    createMutation.isPending ||
    updateMutation.isPending;


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(competitorSchema),
    defaultValues,
  });


  useEffect(() => {

    if (!open) return;

    reset(
      competitor
        ? {
            name: competitor.name || "",
            website: competitor.website || "",
            description: competitor.description || "",
          }
        : defaultValues
    );

  }, [open, competitor, reset]);


  const onSubmit = async (values) => {

    if (!brandId || isPending) return;

    const payload = {
      ...values,

      website: values.website
        ? /^https?:\/\//i.test(values.website)
          ? values.website
          : `https://${values.website}`
        : "",
    };

    try {

      if (isEditing) {

        await updateMutation.mutateAsync({
          competitorId: competitor.id,
          payload,
        });

      } else {

        await createMutation.mutateAsync(payload);

      }

      reset(defaultValues);

      onOpenChange(false);

    } catch {
      // Error toast is handled by the mutation hook.
      // Keep the dialog open so the user can retry.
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

          <DialogTitle>
            {isEditing
              ? "Edit Competitor"
              : "Add Competitor"}
          </DialogTitle>

          <DialogDescription>
            {isEditing
              ? "Update your competitor information."
              : "Add a competitor to your brand's monitoring list."}
          </DialogDescription>

        </DialogHeader>


        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          {/* Name */}

          <div className="space-y-2">

            <Label htmlFor="competitor-name">
              Competitor Name *
            </Label>

            <Input
              id="competitor-name"
              placeholder="e.g. Adidas"
              disabled={isPending}
              {...register("name")}
            />

            {errors.name && (
              <p className="text-xs text-destructive">
                {errors.name.message}
              </p>
            )}

          </div>


          {/* Website */}

          <div className="space-y-2">

            <Label htmlFor="competitor-website">
              Website
            </Label>

            <Input
              id="competitor-website"
              placeholder="https://example.com"
              disabled={isPending}
              {...register("website")}
            />

            {errors.website && (
              <p className="text-xs text-destructive">
                {errors.website.message}
              </p>
            )}

          </div>


          {/* Description */}

          <div className="space-y-2">

            <Label htmlFor="competitor-description">
              Description
            </Label>

            <Textarea
              id="competitor-description"
              placeholder="Briefly describe this competitor..."
              rows={4}
              className="resize-none"
              disabled={isPending}
              {...register("description")}
            />

            {errors.description && (
              <p className="text-xs text-destructive">
                {errors.description.message}
              </p>
            )}

          </div>


          <DialogFooter>

            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isPending || !brandId}
            >

              {isPending && (
                <Loader2 className="size-4 animate-spin" />
              )}

              {isPending
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Add Competitor"}

            </Button>

          </DialogFooter>

        </form>

      </DialogContent>

    </Dialog>

  );

};

export default CompetitorForm;