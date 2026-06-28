import type { ExpenseFilters } from "../../types/filter";
import { categories } from "../../utils/constants";

interface FilterBarProps {
  filters: ExpenseFilters;
  onFilterChange: (filters: ExpenseFilters) => void;
}

const FilterBar = ({
  filters,
  onFilterChange,
}: FilterBarProps) => {
  return (
    <div className="rounded-lg bg-white p-5 shadow">
      <div className="grid gap-4 md:grid-cols-4">
        {/* Search */}
        <input
          type="text"
          placeholder="Search notes..."
          value={filters.search}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              search: e.target.value,
            })
          }
          className="rounded border p-2"
        />

        {/* Category */}
        <select
          value={filters.category}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              category: e.target.value as ExpenseFilters["category"],
            })
          }
          className="rounded border p-2"
        >
          <option value="All">All Categories</option>

          {categories.map((category) => (
            <option
              key={category}
              value={category}
            >
              {category}
            </option>
          ))}
        </select>

        {/* Date */}
        <input
          type="date"
          value={filters.date}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              date: e.target.value,
            })
          }
          className="rounded border p-2"
        />

        {/* Sort */}
        <select
          value={filters.sortBy}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              sortBy: e.target.value as ExpenseFilters["sortBy"],
            })
          }
          className="rounded border p-2"
        >
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
          <option value="highest">Highest Amount</option>
          <option value="lowest">Lowest Amount</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;