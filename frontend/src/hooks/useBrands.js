import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { toast } from "sonner";

import * as brandApi from "@/api/brand.api.js";

import useBrandStore from "@/store/brand.store.js";


export const useBrands = () => {
    return useQuery({
        queryKey: ["brands"],
        queryFn: brandApi.getBrands,
        staleTime: 1000 * 60 * 5
    });
};


export const useBrand = (id) => {
    return useQuery({
        queryKey: ["brands", id],
        queryFn: () => brandApi.getBrandById(id),
        enabled: !!id
    });
};


export const useCreateBrand = () => {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: brandApi.createBrand,

        onSuccess: async () => {

            await queryClient.invalidateQueries({
                queryKey: ["brands"]
            });

            toast.success("Brand created successfully");
        },

        onError: (error) => {

            toast.error(
                error.response?.data?.message ||
                "Failed to create brand"
            );
        }
    });
};


export const useUpdateBrand = () => {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: ({ id, data }) =>
            brandApi.updateBrand(id, data),

        onSuccess: async () => {

            await queryClient.invalidateQueries({
                queryKey: ["brands"]
            });

            toast.success("Brand updated successfully");
        },

        onError: (error) => {

            toast.error(
                error.response?.data?.message ||
                "Failed to update brand"
            );
        }
    });
};


export const useDeleteBrand = () => {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: brandApi.deleteBrand,

        onSuccess: async (_, id) => {

            const store = useBrandStore.getState();

            if (store.activeBrandId === id) {
                store.clearActiveBrand();
            }

            queryClient.removeQueries({
                queryKey: ["brands", id],
                exact: true
            });

            await queryClient.invalidateQueries({
                queryKey: ["brands"]
            });

            toast.success("Brand deleted successfully");
        },

        onError: (error) => {

            toast.error(
                error.response?.data?.message ||
                "Failed to delete brand"
            );
        }
    });
};