import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import type { Expense } from "../../types/expense";

interface ExpenseChartProps {
  expenses: Expense[];
}

const COLORS = [
  "#3B82F6",
  "#22C55E",
  "#F97316",
  "#EF4444",
];

const ExpenseChart = ({ expenses }: ExpenseChartProps) => {
  const chartData = [
    {
      category: "Food",
      total: expenses
        .filter((e) => e.category === "Food")
        .reduce((sum, e) => sum + e.amount, 0),
    },
    {
      category: "Travel",
      total: expenses
        .filter((e) => e.category === "Travel")
        .reduce((sum, e) => sum + e.amount, 0),
    },
    {
      category: "Bills",
      total: expenses
        .filter((e) => e.category === "Bills")
        .reduce((sum, e) => sum + e.amount, 0),
    },
    {
      category: "Others",
      total: expenses
        .filter((e) => e.category === "Others")
        .reduce((sum, e) => sum + e.amount, 0),
    },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Pie Chart */}
      <div className="rounded-lg bg-white p-5 shadow">
        <h2 className="mb-5 text-xl font-semibold">
          Category Distribution
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="total"
              nameKey="category"
              outerRadius={100}
              label
            >
              {chartData.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="rounded-lg bg-white p-5 shadow">
        <h2 className="mb-5 text-xl font-semibold">
          Category Wise Spending
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="category" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="total"
              fill="#2563EB"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExpenseChart;