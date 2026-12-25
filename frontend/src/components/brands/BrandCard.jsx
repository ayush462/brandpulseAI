import {
    Card,
    CardHeader,
    CardContent,
    CardFooter
} from "@/components/ui/card";

import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
    MoreVertical,
    Globe,
    Pencil,
    Trash2,
    Check,
    Building2
} from "lucide-react";

import useBrandStore from "@/store/brand.store.js";

export default function BrandCard({
    brand,
    onEdit,
    onDelete
}) {

    const activeBrandId = useBrandStore(
        (state) => state.activeBrandId
    );

    const setActiveBrand = useBrandStore(
        (state) => state.setActiveBrand
    );

    const isActive = activeBrandId === brand.id;

    return (

        <Card className="flex flex-col transition-shadow hover:shadow-md">

            <CardHeader>

                <div className="flex items-center gap-3">

                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted">

                        <Building2 className="size-6" />

                    </div>

                    <div className="min-w-0 flex-1">

                        <h3 className="truncate font-semibold">
                            {brand.name}
                        </h3>

                        <p className="text-sm text-muted-foreground">
                            {brand.industry || "General"}
                        </p>

                    </div>

                    <DropdownMenu>

                        <DropdownMenuTrigger
                            render={
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    aria-label="Brand actions"
                                />
                            }
                        >
                            <MoreVertical className="size-4" />
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end">

                            <DropdownMenuItem
                                onClick={() => onEdit(brand)}
                            >
                                <Pencil className="mr-2 size-4" />
                                Edit Brand
                            </DropdownMenuItem>

                            <DropdownMenuSeparator />

                            <DropdownMenuItem
                                onClick={() => onDelete(brand)}
                                className="text-destructive"
                            >
                                <Trash2 className="mr-2 size-4" />
                                Delete Brand
                            </DropdownMenuItem>

                        </DropdownMenuContent>

                    </DropdownMenu>

                </div>

            </CardHeader>

            <CardContent className="flex-1 space-y-4">

                <p className="line-clamp-3 text-sm text-muted-foreground">
                    {brand.description ||
                        "No description provided."}
                </p>

                {brand.website && (

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">

                        <Globe className="size-4 shrink-0" />

                        <span className="truncate">
                            {brand.website}
                        </span>

                    </div>

                )}

                {isActive && (
                    <Badge variant="secondary">
                        Active Brand
                    </Badge>
                )}

            </CardContent>

            <CardFooter>

                <Button
                    variant={isActive ? "secondary" : "outline"}
                    className="w-full"
                    disabled={isActive}
                    onClick={() => setActiveBrand(brand.id)}
                >

                    {isActive && (
                        <Check className="mr-2 size-4" />
                    )}

                    {isActive
                        ? "Selected"
                        : "Select Brand"}

                </Button>

            </CardFooter>

        </Card>
    );
}