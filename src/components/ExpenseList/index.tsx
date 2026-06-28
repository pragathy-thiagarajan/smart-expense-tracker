import ExpenseCard from "../ExpenseCard";
import type { Expense } from "../../types/expense";

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

const ExpenseList = ({ expenses, onDelete }: ExpenseListProps) => {

  if (expenses.length === 0) {
    return (
      <div className="rounded-lg bg-white p-10 text-center shadow">

        <h2 className="text-xl font-semibold">
          No Expenses Yet
        </h2>

        <p className="mt-2 text-gray-500">
          Start by adding your first expense.
        </p>

      </div>
    );
  }

  return (

    <div className="space-y-4">

      {expenses.map((expense) => (

        <ExpenseCard
          key={expense.id}
          expense={expense}
          onDelete={onDelete}
        />

      ))}

    </div>
  );
};

export default ExpenseList;