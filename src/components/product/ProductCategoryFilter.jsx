import { useEffect, useState } from "react";
import { getPublicCategories } from "../../api/categoryApi";
import { categoryIcons, defaultCategoryIcon } from "../Category/categoryIcons";

export default function ProductCategoryFilter({ selectedCategory, onCategoryChange }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getPublicCategories()
      .then(setCategories)
      .catch((err) => console.error("Failed to load categories:", err));
  }, []);

  const options = [{ _id: "all", name: "All" }, ...categories];

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((category) => {
        const Icon = categoryIcons[category.name] || defaultCategoryIcon;
        const isActive = selectedCategory === category._id;

        return (
          <button
            key={category._id}
            type="button"
            onClick={() => onCategoryChange(category._id)}
            className={`flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] font-semibold transition-all ${
              isActive
                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-text-light)] shadow-md"
                : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
            }`}
          >
            {category._id !== "all" && <Icon size={13} strokeWidth={1.8} />}
            {category.name}
          </button>
        );
      })}
    </div>
  );
}