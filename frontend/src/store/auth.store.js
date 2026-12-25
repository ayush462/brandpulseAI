import { create } from "zustand";
import { persist } from "zustand/middleware";
import  useBrandStore  from "@/store/brand.store.js";
import useChatStore from "@/store/chat.store.js";

import * as authService from "@/services/auth.service.js";

import { queryClient } from "@/lib/queryClient";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,

      token: null,

      isAuthenticated: false,

      isLoading: false,

      login: async (credentials) => {
        set({ isLoading: true });

        try {
          const data = await authService.login(credentials);

          if (!data?.user || !data?.token) {
            throw new Error("Invalid authentication response");
          }
           useBrandStore.getState().clearActiveBrand();
    queryClient.clear();

          

          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
          });

          return data;

        } finally {
          set({ isLoading: false });
        }
      },

      register: async (credentials) => {
        set({ isLoading: true });

        try {
          const data = await authService.register(credentials);

          if (!data?.user || !data?.token) {
            throw new Error("Invalid authentication response");
          }
 useBrandStore.getState().clearActiveBrand();
    queryClient.clear();
          

          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
          });

          return data;

        } finally {
          set({ isLoading: false });
        }
      },

      logout: () => {
  set({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
  });

  useBrandStore.getState().clearActiveBrand();

  useChatStore.getState().clearActiveConversation();
  queryClient.clear();
},

    }),

    {
      name: "brandpulse-auth",

      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);