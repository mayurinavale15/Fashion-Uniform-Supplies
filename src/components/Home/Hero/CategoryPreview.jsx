import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { getPublicCategories } from "../../../api/categoryApi";
import {
  categoryIcons,
  defaultCategoryIcon,
} from "../../Category/categoryIcons";

export default function CategoryPreview() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getPublicCategories()
      .then((data) => {
        const newest = [...data]
          .sort(
            (a, b) =>
              new Date(b.createdAt) - new Date(a.createdAt)
          )
          .slice(0, 10);

        setCategories(newest);
      })
      .catch((err) =>
        console.error("Failed to load categories:", err)
      );
  }, []);

  return (
    <div
      className="
        w-full
        max-w-[320px]
        rounded-3xl
        border
        border-[var(--color-text-light)]/15
        bg-[var(--color-text-light)]/10
        p-5
        backdrop-blur-md
        sm:max-w-[340px]
      "
    >
      <p
        className="
          mb-4
          text-[11px]
          font-semibold
          uppercase
          tracking-[0.18em]
          text-[var(--color-text-light)]/60
        "
      >
        Fashion & Uniform Supplies
      </p>

      {/* Scrollable category list */}
      <div
        className="
          flex
          max-h-[330px]
          flex-col
          gap-1.5
          overflow-y-auto
          pr-1

          scrollbar-thin
          scrollbar-thumb-[var(--color-text-light)]/20
          scrollbar-track-transparent
        "
      >
        {categories.map((cat) => {
          const Icon =
            categoryIcons[cat.name] || defaultCategoryIcon;

          return (
            <Link
              key={cat._id}
              to={`/products?category=${cat._id}#products`}
              className="
                group
                flex
                items-center
                gap-3
                rounded-2xl
                px-2
                py-2.5
                text-left
                transition-colors
                hover:bg-[var(--color-text-light)]/10
              "
            >
              <span
                className="
                  flex
                  h-10
                  w-10
                  flex-none
                  items-center
                  justify-center
                  rounded-full
                  bg-[var(--color-text-light)]/15
                  text-[var(--color-text-light)]
                "
              >
                <Icon className="h-[18px] w-[18px]" />
              </span>

              <span className="min-w-0 flex-1">
                <span
                  className="
                    block
                    text-sm
                    font-semibold
                    text-[var(--color-text-light)]
                  "
                >
                  {cat.name}
                </span>

                <span
                  className="
                    block
                    truncate
                    text-xs
                    text-[var(--color-text-light)]/60
                  "
                >
                  {cat.description}
                </span>
              </span>

              <ChevronRight
                className="
                  h-4
                  w-4
                  flex-none
                  text-[var(--color-text-light)]/50
                  transition
                  group-hover:translate-x-0.5
                  group-hover:text-[var(--color-text-light)]
                "
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}