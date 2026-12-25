import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { toast } from "sonner";

import {
  getCompetitors,
  createCompetitor,
  updateCompetitor,
  deleteCompetitor,
  discoverCompetitors,
} from "@/api/competitor.api.js";

const getErrorMessage = (error) =>
  error.response?.data?.message ||
  error.message ||
  "Something went wrong";


// GET COMPETITORS

export const useCompetitors = (brandId) => {
  return useQuery({
    queryKey: ["competitors", brandId],

    queryFn: () => getCompetitors(brandId),

    enabled: !!brandId,

    staleTime: 1000 * 60 * 5,
  });
};


// CREATE COMPETITOR

export const useCreateCompetitor = (brandId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) =>
      createCompetitor(brandId, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["competitors", brandId],
      });

      toast.success("Competitor added successfully");
    },

    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
};


// UPDATE COMPETITOR

export const useUpdateCompetitor = (brandId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ competitorId, payload }) =>
      updateCompetitor(
        brandId,
        competitorId,
        payload
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["competitors", brandId],
      });

      toast.success("Competitor updated successfully");
    },

    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
};


// DELETE COMPETITOR

export const useDeleteCompetitor = (brandId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (competitorId) =>
      deleteCompetitor(brandId, competitorId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["competitors", brandId],
      });

      toast.success("Competitor deleted successfully");
    },

    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
};
// AI DISCOVER COMPETITORS

export const useDiscoverCompetitors = (brandId) => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationKey: ["discover-competitors", brandId],

    mutationFn: () => {

      if (!brandId) {
        throw new Error("Please select a brand");
      }

      return discoverCompetitors(brandId);

    },

    retry: false,

    onSuccess: async (data) => {

      await queryClient.invalidateQueries({
        queryKey: ["competitors", brandId],
      });

      const saved = data.saved ?? data.data?.saved;

      if (typeof saved === "number") {

        if (saved === 0) {

          toast.info("No new competitors found");

        } else {

          toast.success(
            `${saved} new competitor${saved === 1 ? "" : "s"} discovered`
          );

        }

      } else {

        toast.success("Competitor discovery completed");

      }

    },

    onError: (error) => {

      toast.error(getErrorMessage(error));

    },

  });

};