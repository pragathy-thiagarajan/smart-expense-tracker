import { useState } from "react";
import { v4 as uuid } from "uuid";

import type { Expense, Category } from "../../types/expense";
import { categories } from "../../utils/constants";

interface ExpenseFormProps {
  onAddExpense: (expense: Expense) => void;
}

const ExpenseForm = ({ onAddExpense }: ExpenseFormProps) => {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category>("Food");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!amount || !date) {
      alert("Please fill all required fields.");
      return;
    }

    if (Number(amount) <= 0) {
      alert("Amount must be greater than 0.");
      return;
    }

    const expense: Expense = {
      id: uuid(),
      amount: Number(amount),
      category,
      date,
      note,
    };

    onAddExpense(expense);

    // Reset Form
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().split("T")[0]);
    setNote("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg bg-white p-6 shadow-md"
    >
      <h2 className="mb-5 text-xl font-semibold">
        Add Expense
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Amount */}
        <div>
          <label className="mb-1 block text-sm font-medium">
            Amount
          </label>
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            min={0}
            onChange={(e) => {
              const value = e.target.value;

              if (value === "" || Number(value) >= 0) {
                setAmount(value);
              }
            }}
            className="w-full rounded border p-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Category */}
        <div>
          <label className="mb-1 block text-sm font-medium">
            Category
          </label>
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as Category)
            }
            className="w-full rounded border p-2"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        {/* Date */}
        <div>
          <label className="mb-1 block text-sm font-medium">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded border p-2"
          />
        </div>
        {/* Note */}
        <div>
          <label className="mb-1 block text-sm font-medium">
            Note
          </label>
          <textarea
            rows={3}
            placeholder="Enter notes..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full rounded border p-2"
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 rounded bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700"
      >
        Add Expense
      </button>
    </form>
  );
};

export default ExpenseForm;