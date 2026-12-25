import { useState } from "react";

import {
    Plus,
    Building2,
    AlertCircle
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { useBrands } from "@/hooks/useBrands";

import BrandCard from "@/components/brands/BrandCard";
import BrandDialog from "@/components/brands/BrandDialog";
import BrandSkeleton from "@/components/brands/BrandSkeleton";
import DeleteBrandDialog from "@/components/brands/DeleteBrandDialog";

export default function BrandsPage() {

    const [dialogOpen, setDialogOpen] = useState(false);

    const [deleteOpen, setDeleteOpen] = useState(false);

    const [selectedBrand, setSelectedBrand] = useState(null);

    const {
        data: brands = [],
        isPending,
        isError,
        refetch
    } = useBrands();

    const handleCreate = () => {

        setSelectedBrand(null);
        setDialogOpen(true);
    };

    const handleEdit = (brand) => {

        setSelectedBrand(brand);
        setDialogOpen(true);
    };

    const handleDelete = (brand) => {

        setSelectedBrand(brand);
        setDeleteOpen(true);
    };

    return (

        <div className="space-y-6">

            {/* Page Header */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold tracking-tight">
                        Your Brands
                    </h1>

                    <p className="mt-1 text-muted-foreground">
                        Manage and monitor your brands.
                    </p>

                </div>

                <Button onClick={handleCreate}>

                    <Plus className="mr-2 size-4" />

                    Add Brand

                </Button>

            </div>

            {/* Loading State */}

            {isPending && (

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

                    {Array.from({ length: 3 }).map((_, i) => (

                        <BrandSkeleton key={i} />

                    ))}

                </div>

            )}

            {/* Error State */}

            {isError && (

                <div className="flex flex-col items-center justify-center gap-4 rounded-xl border p-12">

                    <AlertCircle className="size-10 text-destructive" />

                    <h3 className="font-semibold">
                        Failed to load brands
                    </h3>

                    <Button
                        variant="outline"
                        onClick={() => refetch()}
                    >
                        Try Again
                    </Button>

                </div>

            )}

            {/* Empty State */}

            {!isPending &&
                !isError &&
                brands.length === 0 && (

                    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed p-16 text-center">

                        <div className="rounded-full bg-muted p-5">

                            <Building2 className="size-10 text-muted-foreground" />

                        </div>

                        <h2 className="text-xl font-semibold">
                            No brands yet
                        </h2>

                        <p className="max-w-sm text-muted-foreground">
                            Register your first brand to
                            start AI-powered research,
                            competitor analysis and
                            marketing strategy generation.
                        </p>

                        <Button onClick={handleCreate}>

                            <Plus className="mr-2 size-4" />

                            Create Your First Brand

                        </Button>

                    </div>

                )}

            {/* Brand Grid */}

            {!isPending &&
                !isError &&
                brands.length > 0 && (

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

                        {brands.map((brand) => (

                            <BrandCard
                                key={brand.id}
                                brand={brand}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />

                        ))}

                        <button
                            onClick={handleCreate}
                            className="flex min-h-60 flex-col items-center justify-center gap-3 rounded-xl border border-dashed text-muted-foreground transition-colors hover:bg-muted/50"
                        >

                            <Plus className="size-8" />

                            <span className="font-medium">
                                Add New Brand
                            </span>

                        </button>

                    </div>

                )}

            {/* Dialogs */}

            {dialogOpen && (

                <BrandDialog
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    brand={selectedBrand}
                />

            )}

            {deleteOpen && (

                <DeleteBrandDialog
                    open={deleteOpen}
                    onOpenChange={setDeleteOpen}
                    brand={selectedBrand}
                />

            )}

        </div>
    );
}