import { useEffect, useState } from "react";
import CategoryCard from "./CategoryCard";
import { getPublicCategories } from "../../api/categoryApi";

export default function CategoryGrid() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPublicCategories()
      .then(setCategories)
      .catch((err) =>
        console.error("Failed to load categories:", err)
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <p className="text-center text-sm text-[var(--color-text-muted)]">
        Loading categories...
      </p>
    );
  }

  if (categories.length === 0) {
    return (
      <p className="text-center text-sm text-[var(--color-text-muted)]">
        No categories yet.
      </p>
    );
  }

  return (
    <div
      className="
        grid
        grid-cols-1
        gap-5
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
      "
    >
      {categories.map((category) => (
        <CategoryCard
          key={category._id}
          category={category}
        />
      ))}
    </div>
  );
}