import api from "@/lib/axios";

export const getCompetitors = async (brandId) => {
  const { data } = await api.get(
    `/brands/${brandId}/competitors`
  );

  return data.competitors;
};

export const createCompetitor = async (brandId, payload) => {
  const { data } = await api.post(
    `/brands/${brandId}/competitors`,
    payload
  );

  return data.competitor;
};

export const updateCompetitor = async (
  brandId,
  competitorId,
  payload
) => {
  const { data } = await api.patch(
    `/brands/${brandId}/competitors/${competitorId}`,
    payload
  );

  return data.competitor;
};

export const deleteCompetitor = async (
  brandId,
  competitorId
) => {
  const { data } = await api.delete(
    `/brands/${brandId}/competitors/${competitorId}`
  );

  return data;
};
export const discoverCompetitors = async (brandId) => {

  const { data } = await api.post(
    `/ai/competitors/${brandId}`,
    {},
    {
      timeout: 120000,
    }
  );

  return data;
};