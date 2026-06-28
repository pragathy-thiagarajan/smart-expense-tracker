export type Category = "Food" | "Travel" | "Bills" | "Others";

export interface Expense {
  id: string;
  amount: number;
  category: Category;
  date: string;
  note: string;
}