import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useBrandStore = create(
  persist(
    (set) => ({
      activeBrandId: null,

      setActiveBrand: (brandId) =>
        set({
          activeBrandId: brandId,
        }),

      clearActiveBrand: () =>
        set({
          activeBrandId: null,
        }),
    }),

    {
      name: "brandpulse-brand",

      partialize: (state) => ({
        activeBrandId: state.activeBrandId,
      }),
    }
  )
);