import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useThemeStore = create(
  persist(
    (set) => ({
      mode: "dark",

      theme: "emerald",

      setMode: (mode) => set({ mode }),

      setTheme: (theme) => set({ theme }),

      toggleMode: () =>
        set((state) => ({
          mode: state.mode === "dark" ? "light" : "dark",
        })),
    }),
    {
      name: "brandpulse-theme",
    }
  )
);