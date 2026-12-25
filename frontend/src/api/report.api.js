import api from "@/lib/axios";

// Generate complete AI report

export const generateReport = async (brandId) => {

  const { data } = await api.post(
    `/ai/report/${brandId}`,
    {},
    {
      timeout: 300000,
    }
  );

  return data.report ?? data.data ?? data;
};


// Get latest report

export const getLatestReport = async (brandId) => {

  try {

    const { data } = await api.get(
      `/reports/brand/${brandId}/latest`
    );

    return data.report ?? null;

  } catch (error) {

    if (error.response?.status === 404) {
      return null;
    }

    throw error;

  }

};


// Get report history

export const getReports = async (brandId) => {

  const { data } = await api.get(
    `/reports/brand/${brandId}`
  );

  return data.reports;

};


// Get individual report

export const getReportById = async (reportId) => {

  const { data } = await api.get(
    `/reports/${reportId}`
  );

  return data.report;

};


// Delete report

export const deleteReport = async (reportId) => {

  const { data } = await api.delete(
    `/reports/${reportId}`
  );

  return data;

};