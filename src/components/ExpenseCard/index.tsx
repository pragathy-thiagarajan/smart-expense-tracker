import dayjs from "dayjs";
import DeleteIcon from "@mui/icons-material/Delete";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import FlightIcon from "@mui/icons-material/Flight";
import ReceiptIcon from "@mui/icons-material/Receipt";
import CategoryIcon from "@mui/icons-material/Category";
import Tooltip from "@mui/material/Tooltip";

import type { Expense } from "../../types/expense";

interface ExpenseCardProps {
  expense: Expense;
  onDelete: (id: string) => void;
}

const ExpenseCard = ({ expense, onDelete }: ExpenseCardProps) => {

  const getCategoryIcon = () => {
    switch (expense.category) {
      case "Food":
        return <RestaurantIcon className="text-orange-500" />;

      case "Travel":
        return <FlightIcon className="text-sky-500" />;

      case "Bills":
        return <ReceiptIcon className="text-red-500" />;

      default:
        return <CategoryIcon className="text-gray-500" />;
    }
  };

  return (
    <div className="flex items-center justify-between rounded-lg bg-white p-4 shadow">
      <div className="flex items-center gap-4">
        {getCategoryIcon()}
        <div>
          <h3 className="font-semibold">
            {expense.category}
          </h3>
          <p className="text-sm text-gray-500">
            {expense.note || "No Notes"}
          </p>
          <p className="text-xs text-gray-400">
            {dayjs(expense.date).format("DD MMM YYYY")}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-5">
        <p className="text-xl font-bold text-green-600">
          ₹{expense.amount}
        </p>
        <Tooltip title="Delete Expense">
          <span>
            <button
              type="button"
              onClick={() => onDelete(expense.id)}
              aria-label="Delete expense"
            >
              <DeleteIcon />
            </button>
          </span>
        </Tooltip>
      </div>
    </div >
  );
};

export default ExpenseCard;