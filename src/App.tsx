import { useEffect, useState } from "react";
import type { Expense } from "./types/expense";
import type { ExpenseFilters } from "./types/filter";
import { loadExpenses, saveExpenses } from "./utils/storage";

import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import FilterBar from "./components/FilterBar";
import ExpenseChart from "./components/ExpenseChart";

function App() {
  const deleteExpense = (id: string) => {
    if (!window.confirm("Delete this expense?")) return;

    setExpenses((prev) =>
      prev.filter((expense) => expense.id !== id)
    );
  };
  const [filters, setFilters] = useState<ExpenseFilters>({
    search: "",
    category: "All",
    date: "",
    sortBy: "latest",
  });
  // const [expenses, setExpenses] = useState<Expense[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>(() => loadExpenses());
  const addExpense = (expense: Expense) => {
    setExpenses((prev) => [expense, ...prev]);
  };
  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);
  const filteredExpenses = [...expenses]
    // Search by note
    .filter((expense) =>
      expense.note.toLowerCase().includes(filters.search.toLowerCase())
    )

    // Filter by category
    .filter((expense) =>
      filters.category === "All"
        ? true
        : expense.category === filters.category
    )

    // Filter by date
    .filter((expense) =>
      filters.date
        ? expense.date === filters.date
        : true
    )

    // Sorting
    .sort((a, b) => {
      switch (filters.sortBy) {
        case "latest":
          return (
            new Date(b.date).getTime() -
            new Date(a.date).getTime()
          );

        case "oldest":
          return (
            new Date(a.date).getTime() -
            new Date(b.date).getTime()
          );

        case "highest":
          return b.amount - a.amount;

        case "lowest":
          return a.amount - b.amount;

        default:
          return 0;
      }
    });
  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <main className="mx-auto max-w-6xl space-y-8 p-6">
        <SummaryCards expenses={expenses} />
        <ExpenseForm onAddExpense={addExpense} />
        <FilterBar
          filters={filters}
          onFilterChange={setFilters}
        />
        <ExpenseChart expenses={filteredExpenses} />
        <ExpenseList
          expenses={filteredExpenses}
          onDelete={deleteExpense}
        />
      </main>
    </div>
  );
}

export default App;