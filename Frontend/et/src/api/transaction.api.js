import api from "./axios";

export const addTransaction = (data) => {
  return api.post("/transactions", data);
};
// Fetch all transactions (optionally filtered)
export const getTransactions = (params = {}) => {
  return api.get("/transactions", { params });
};
