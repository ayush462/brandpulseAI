import { create } from "zustand";
import { persist } from "zustand/middleware";
const useBrandStore = create(

    persist(

        (set) => ({

            activeBrandId: null,

            setActiveBrand: (brandId) =>
                set({
                    activeBrandId: brandId
                }),

            clearActiveBrand: () =>
                set({
                    activeBrandId: null
                })
        }),

        {
            name: "brandpulse-brand-storage",

            partialize: (state) => ({
                activeBrandId: state.activeBrandId
            })
        }
    )
);
export default useBrandStore;

 