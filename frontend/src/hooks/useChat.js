import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { toast } from "sonner";

import {
  createConversation,
  getConversations,
  getMessages,
  sendMessage,
} from "@/api/chat.api.js";


const getErrorMessage = (error) => {

  return (
    error.response?.data?.message ||
    error.message ||
    "Something went wrong"
  );

};


// Get all conversations of a brand

export const useConversations = (brandId) => {

  return useQuery({

    queryKey: ["conversations", brandId],

    queryFn: () => getConversations(brandId),

    enabled: !!brandId,

    staleTime: 60 * 1000,

  });

};


// Get conversation messages

export const useMessages = (conversationId) => {

  return useQuery({

    queryKey: ["messages", conversationId],

    queryFn: () => getMessages(conversationId),

    enabled: !!conversationId,

    staleTime: 30 * 1000,

  });

};


// Create new conversation

export const useCreateConversation = (brandId) => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationKey: ["create-conversation", brandId],


    mutationFn: (title) => {

      if (!brandId) {

        throw new Error("Please select a brand");

      }

      return createConversation({

        brandId,

        title: title?.trim() || "New conversation",

      });

    },


    retry: false,


    onSuccess: async () => {

      await queryClient.invalidateQueries({

        queryKey: ["conversations", brandId],

      });

    },


    onError: (error) => {

      toast.error(getErrorMessage(error));

    },

  });

};


// Send message

export const useSendMessage = (brandId) => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationKey: ["send-message", brandId],


    mutationFn: ({ conversationId, message }) => {

      if (!conversationId) {

        throw new Error("No conversation selected");

      }

      if (!message?.trim()) {

        throw new Error("Message cannot be empty");

      }

      return sendMessage(

        conversationId,

        message.trim()

      );

    },


    retry: false,


    onSuccess: async (_, variables) => {

      await Promise.all([

        queryClient.invalidateQueries({

          queryKey: [
            "messages",
            variables.conversationId,
          ],

        }),

        queryClient.invalidateQueries({

          queryKey: ["conversations", brandId],

        }),

      ]);

    },


    onError: async (error, variables) => {

      toast.error(getErrorMessage(error));

      // Recover any messages already saved
      // by the backend before the error.

      if (variables?.conversationId) {

        await queryClient.invalidateQueries({

          queryKey: [
            "messages",
            variables.conversationId,
          ],

        });

      }

    },

  });

};