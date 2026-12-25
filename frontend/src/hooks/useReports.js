import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { toast } from "sonner";

import {
  generateReport,
  getLatestReport,
  getReports,
  getReportById,
  deleteReport,
} from "@/api/report.api.js";


const getErrorMessage = (error) => {

  return (
    error.response?.data?.message ||
    error.message ||
    "Something went wrong"
  );

};


// Get latest report

export const useLatestReport = (brandId) => {

  return useQuery({

    queryKey: ["reports", brandId, "latest"],

    queryFn: () => getLatestReport(brandId),

    enabled: !!brandId,

    staleTime: 5 * 60 * 1000,

  });

};


// Get report history

export const useReports = (brandId) => {

  return useQuery({

    queryKey: ["reports", brandId, "history"],

    queryFn: () => getReports(brandId),

    enabled: !!brandId,

    staleTime: 5 * 60 * 1000,

  });

};


// Get individual report

export const useReportById = (reportId) => {

  return useQuery({

    queryKey: ["report", reportId],

    queryFn: () => getReportById(reportId),

    enabled: !!reportId,

  });

};


// Generate report

export const useGenerateReport = (brandId) => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationKey: ["generate-report", brandId],

    mutationFn: () => {

      if (!brandId) {
        throw new Error("Please select a brand");
      }

      return generateReport(brandId);

    },

    retry: false,

    onSuccess: async () => {

      await Promise.all([

        queryClient.invalidateQueries({
          queryKey: ["reports", brandId],
        }),

        queryClient.invalidateQueries({
          queryKey: ["competitors", brandId],
        }),

      ]);

      toast.success("AI report generated successfully");

    },

    onError: (error) => {

      toast.error(getErrorMessage(error));

    },

  });

};


// Delete report

export const useDeleteReport = (brandId) => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationFn: deleteReport,

    onSuccess: async (_, reportId) => {

      queryClient.removeQueries({
        queryKey: ["report", reportId],
        exact: true,
      });

      await queryClient.invalidateQueries({
        queryKey: ["reports", brandId],
      });

      toast.success("Report deleted successfully");

    },

    onError: (error) => {

      toast.error(getErrorMessage(error));

    },

  });

};