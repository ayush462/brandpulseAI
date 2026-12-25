import { Loader2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

import {
  useDeleteCompetitor,
} from "@/hooks/useCompetitors";


const DeleteCompetitorDialog = ({
  open,
  onOpenChange,
  brandId,
  competitor,
}) => {

  const deleteMutation = useDeleteCompetitor(brandId);

  const isPending = deleteMutation.isPending;


  const handleDelete = async () => {

    if (!competitor || !brandId || isPending) return;

    try {

      await deleteMutation.mutateAsync(competitor.id);

      onOpenChange(false);

    } catch {
      // Error handled by mutation hook.
    }

  };


  return (

    <AlertDialog
      open={open}
      onOpenChange={(value) => {
        if (!isPending) {
          onOpenChange(value);
        }
      }}
    >

      <AlertDialogContent>

        <AlertDialogHeader>

          <AlertDialogTitle>
            Delete competitor?
          </AlertDialogTitle>

          <AlertDialogDescription>

            Are you sure you want to remove{" "}

            <span className="font-semibold text-foreground">
              {competitor?.name}
            </span>

            {" "}from your competitor list?
            This action cannot be undone.

          </AlertDialogDescription>

        </AlertDialogHeader>


        <AlertDialogFooter>

          <AlertDialogCancel disabled={isPending}>
            Cancel
          </AlertDialogCancel>

          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isPending || !competitor || !brandId}
          >

            {isPending && (
              <Loader2 className="size-4 animate-spin" />
            )}

            {isPending
              ? "Deleting..."
              : "Delete Competitor"}

          </Button>

        </AlertDialogFooter>

      </AlertDialogContent>

    </AlertDialog>

  );

};

export default DeleteCompetitorDialog;