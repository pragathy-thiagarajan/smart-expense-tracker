import type { Expense } from "../../types/expense";

interface SummaryCardsProps {
  expenses: Expense[];
}

interface CardProps {
  title: string;
  value: number;
}

const SummaryCards = ({ expenses }: SummaryCardsProps) => {
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const food = expenses
    .filter((expense) => expense.category === "Food")
    .reduce((sum, expense) => sum + expense.amount, 0);

  const travel = expenses
    .filter((expense) => expense.category === "Travel")
    .reduce((sum, expense) => sum + expense.amount, 0);

  const bills = expenses
    .filter((expense) => expense.category === "Bills")
    .reduce((sum, expense) => sum + expense.amount, 0);

  const others = expenses
    .filter((expense) => expense.category === "Others")
    .reduce((sum, expense) => sum + expense.amount, 0);

  const summary = [
    {
      title: "Total",
      value: total,
    },
    {
      title: "Food",
      value: food,
    },
    {
      title: "Travel",
      value: travel,
    },
    {
      title: "Bills",
      value: bills,
    },
    {
      title: "Others",
      value: others,
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {summary.map((item) => (
        <Card
          key={item.title}
          title={item.title}
          value={item.value}
        />
      ))}
    </section>
  );
};

const Card = ({ title, value }: CardProps) => {
  return (
    <div className="rounded-lg bg-white p-5 shadow transition hover:shadow-lg">
      <h3 className="text-gray-500">{title}</h3>

      <p className="mt-2 text-2xl font-bold text-blue-600">
        ₹{value.toLocaleString("en-IN")}
      </p>
    </div>
  );
};

export default SummaryCards;