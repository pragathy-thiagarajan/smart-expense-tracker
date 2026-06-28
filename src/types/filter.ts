import type { Category } from "./expense";

export interface ExpenseFilters {
  search: string;
  category: Category | "All";
  date: string;
  sortBy: "latest" | "oldest" | "highest" | "lowest";
}