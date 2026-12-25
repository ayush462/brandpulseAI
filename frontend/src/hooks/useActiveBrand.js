import { useBrands } from "@/hooks/useBrands";
import useBrandStore from "@/store/brand.store.js";

export default function useActiveBrand() {

    const { data: brands = [], isPending } = useBrands();

    const activeBrandId = useBrandStore(
        (state) => state.activeBrandId
    );

    const activeBrand = brands.find(
        (brand) => brand.id === activeBrandId
    ) || null;

    return {
        activeBrand,
        activeBrandId: activeBrand?.id || null,
        isPending
    };
}