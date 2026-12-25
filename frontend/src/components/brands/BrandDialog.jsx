import { useState } from "react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import {
    useCreateBrand,
    useUpdateBrand
} from "@/hooks/useBrands";

import { Loader2 } from "lucide-react";

export default function BrandDialog({
    open,
    onOpenChange,
    brand = null
}) {

    const isEditing = !!brand;

    const [form, setForm] = useState({
        name: brand?.name || "",
        website: brand?.website || "",
        industry: brand?.industry || "",
        description: brand?.description || ""
    });

    const createMutation = useCreateBrand();
    const updateMutation = useUpdateBrand();

    const isPending =
        createMutation.isPending ||
        updateMutation.isPending;

    const handleChange = (e) => {

        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const data = {
                ...form,
                name: form.name.trim()
            };

            if (isEditing) {

                await updateMutation.mutateAsync({
                    id: brand.id,
                    data
                });

            } else {

                await createMutation.mutateAsync(data);
            }

            onOpenChange(false);

        } catch {
            // Error toast handled by mutation hooks
        }
    };

    return (
        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >
            <DialogContent className="sm:max-w-md">

                <DialogHeader>
                    <DialogTitle>
                        {isEditing
                            ? "Edit Brand"
                            : "Create Brand"}
                    </DialogTitle>

                    <DialogDescription>
                        Manage your brand information
                        for AI-powered market research.
                    </DialogDescription>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <div className="space-y-2">
                        <Label htmlFor="name">
                            Brand Name
                        </Label>

                        <Input
                            id="name"
                            name="name"
                            placeholder="Nike"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="website">
                            Website
                        </Label>

                        <Input
                            id="website"
                            name="website"
                            type="url"
                            placeholder="https://nike.com"
                            value={form.website}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="industry">
                            Industry
                        </Label>

                        <Input
                            id="industry"
                            name="industry"
                            placeholder="Sportswear"
                            value={form.industry}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">
                            Description
                        </Label>

                        <Textarea
                            id="description"
                            name="description"
                            placeholder="Tell us about your brand..."
                            value={form.description}
                            onChange={handleChange}
                            rows={4}
                        />
                    </div>

                    <DialogFooter>

                        <Button
                            type="button"
                            variant="outline"
                            disabled={isPending}
                            onClick={() =>
                                onOpenChange(false)
                            }
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            disabled={
                                isPending ||
                                !form.name.trim()
                            }
                        >

                            {isPending && (
                                <Loader2
                                    className="mr-2 size-4 animate-spin"
                                />
                            )}

                            {isEditing
                                ? "Save Changes"
                                : "Create Brand"}

                        </Button>

                    </DialogFooter>

                </form>

            </DialogContent>
        </Dialog>
    );
}