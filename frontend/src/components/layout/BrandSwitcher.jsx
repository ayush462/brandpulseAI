import { useEffect } from "react";

import {
    Building2,
    ChevronsUpDown,
    Check,
    Plus,
    Loader2
} from "lucide-react";

import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";

import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";

import { useBrands } from "@/hooks/useBrands";
import useBrandStore from "@/store/brand.store.js";

export default function BrandSwitcher() {

    const navigate = useNavigate();

    const {
        data: brands = [],
        isPending,
        isError,
        isSuccess
    } = useBrands();

    const activeBrandId = useBrandStore(
        (state) => state.activeBrandId
    );

    const setActiveBrand = useBrandStore(
        (state) => state.setActiveBrand
    );

    const clearActiveBrand = useBrandStore(
        (state) => state.clearActiveBrand
    );

    const activeBrand = brands.find(
        (brand) => brand.id === activeBrandId
    );

    // Synchronize selected brand with server data

    useEffect(() => {

        if (!isSuccess) return;

        if (brands.length === 0) {

            if (activeBrandId) {
                clearActiveBrand();
            }

            return;
        }

        const brandExists = brands.some(
            (brand) => brand.id === activeBrandId
        );

        if (!brandExists) {
            setActiveBrand(brands[0].id);
        }

    }, [
        brands,
        isSuccess,
        activeBrandId,
        setActiveBrand,
        clearActiveBrand
    ]);

    if (isPending) {

        return (
            <Button variant="outline" disabled>

                <Loader2 className="size-4 animate-spin" />

                Loading brands...

            </Button>
        );
    }

    if (isError) {

        return (
            <Button
                variant="outline"
                onClick={() => navigate("/dashboard/brands")}
            >
                Brands unavailable
            </Button>
        );
    }

    if (brands.length === 0) {

        return (
            <Button
                variant="outline"
                onClick={() => navigate("/dashboard/brands")}
            >

                <Plus className="size-4" />

                Add Brand

            </Button>
        );
    }

    return (

        <DropdownMenu>

            <DropdownMenuTrigger
                render={
                    <Button
                        variant="outline"
                        className="h-10 min-w-0 gap-2 sm:min-w-44"
                    />
                }
            >

                <Building2 className="size-4 shrink-0" />

                <span className="max-w-24 truncate sm:max-w-40">

                    {activeBrand?.name || "Select Brand"}

                </span>

                <ChevronsUpDown className="ml-auto size-4 opacity-50" />

            </DropdownMenuTrigger>

            <DropdownMenuContent
                align="start"
                className="w-64"
            >

                <div className="px-2 py-2 text-xs font-medium text-muted-foreground">

                    Switch Brand

                </div>

                {brands.map((brand) => (

                    <DropdownMenuItem
                        key={brand.id}
                        onClick={() => setActiveBrand(brand.id)}
                        className="cursor-pointer gap-3"
                    >

                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted">

                            <Building2 className="size-4" />

                        </div>

                        <div className="min-w-0 flex-1">

                            <p className="truncate font-medium">
                                {brand.name}
                            </p>

                            <p className="truncate text-xs text-muted-foreground">
                                {brand.industry || "General"}
                            </p>

                        </div>

                        {activeBrandId === brand.id && (

                            <Check className="size-4 shrink-0" />

                        )}

                    </DropdownMenuItem>

                ))}

                <DropdownMenuSeparator />

                <DropdownMenuItem
                    onClick={() => navigate("/dashboard/brands")}
                >

                    <Plus className="size-4" />

                    Manage Brands

                </DropdownMenuItem>

            </DropdownMenuContent>

        </DropdownMenu>
    );
}