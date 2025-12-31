import api from "./axios";

export const getFinanceSummary = () => {
  return api.get("/finance/summary");
};
