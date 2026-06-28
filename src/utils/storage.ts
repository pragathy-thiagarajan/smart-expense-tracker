import type { Expense } from "../types/expense";

const STORAGE_KEY = "expenses";

export const saveExpenses = (expenses: Expense[]): void => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(expenses)
  );
};

export const loadExpenses = (): Expense[] => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    return [];
  }

  return JSON.parse(data);
};

export const clearExpenses = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};