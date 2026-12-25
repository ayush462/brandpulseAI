import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogCancel
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

import { useDeleteBrand } from "@/hooks/useBrands";

import { Loader2 } from "lucide-react";

export default function DeleteBrandDialog({
    open,
    onOpenChange,
    brand
}) {

    const deleteMutation = useDeleteBrand();

    const handleDelete = async () => {

        if (!brand) return;

        try {

            await deleteMutation.mutateAsync(
                brand.id
            );

            onOpenChange(false);

        } catch {
            // Error handled by mutation hook
        }
    };

    return (

        <AlertDialog
            open={open}
            onOpenChange={onOpenChange}
        >

            <AlertDialogContent>

                <AlertDialogHeader>

                    <AlertDialogTitle>
                        Delete {brand?.name}?
                    </AlertDialogTitle>

                    <AlertDialogDescription>
                        This action cannot be undone.
                        Your brand and its associated
                        data may be permanently deleted.
                    </AlertDialogDescription>

                </AlertDialogHeader>

                <AlertDialogFooter>

                    <AlertDialogCancel
                        disabled={deleteMutation.isPending}
                    >
                        Cancel
                    </AlertDialogCancel>

                    <Button
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={deleteMutation.isPending}
                    >

                        {deleteMutation.isPending && (
                            <Loader2
                                className="mr-2 size-4 animate-spin"
                            />
                        )}

                        Delete Brand

                    </Button>

                </AlertDialogFooter>

            </AlertDialogContent>

        </AlertDialog>
    );
}