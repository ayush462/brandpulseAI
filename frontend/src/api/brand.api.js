import api from "@/lib/axios";

export const getBrands = async () => {
    const { data } = await api.get("/brands");

    return data.brands;
};

export const getBrandById = async (id) => {
    const { data } = await api.get(`/brands/${id}`);

    return data.brand;
};

export const createBrand = async (brandData) => {
    const { data } = await api.post(
        "/brands",
        brandData
    );

    return data.brand;
};

export const updateBrand = async (id, brandData) => {
    const { data } = await api.patch(
        `/brands/${id}`,
        brandData
    );

    return data.brand;
};

export const deleteBrand = async (id) => {
    const { data } = await api.delete(
        `/brands/${id}`
    );

    return data;
};