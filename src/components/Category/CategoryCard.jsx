import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  categoryIcons,
  defaultCategoryIcon,
} from "./categoryIcons";
import { getImageUrl } from "../../utils/getImageUrl";

export default function CategoryCard({ category }) {
  const Icon =
    categoryIcons[category.name] || defaultCategoryIcon;

  return (
    <Link
      to={`/products?category=${category._id}`}
      className="
        group
        relative
        flex
        h-[300px]
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-[var(--color-border)]
        bg-[var(--color-surface)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      {/* Image */}
      <div
        className="
          relative
          h-[190px]
          w-full
          shrink-0
          overflow-hidden
          bg-[var(--color-surface-muted)]
        "
      >
        {category.image ? (
          <img
            src={getImageUrl(category.image)}
            alt={category.name}
            loading="lazy"
            className="
              h-full
              w-full
              object-contain
              transition-transform
              duration-500
              ease-out
              group-hover:scale-[1.03]
            "
            onError={(e) => {
              console.error(
                "Category image failed:",
                category.name,
                category.image,
                getImageUrl(category.image)
              );

              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Icon
              size={34}
              strokeWidth={1.5}
              className="text-[var(--color-text-muted)]"
            />
          </div>
        )}

        {/* Image Overlay */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-[var(--color-footer)]/5
            transition-colors
            duration-300
            group-hover:bg-[var(--color-footer)]/10
          "
        />

        {/* Category Icon */}
        <div
          className="
            absolute
            bottom-3
            left-3
            flex
            h-7
            w-7
            items-center
            justify-center
            rounded-full
            bg-[var(--color-footer)]/25
            text-[var(--color-text-light)]
            backdrop-blur-sm
          "
        >
          <Icon
            size={16}
            strokeWidth={1.8}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative flex-1 px-3.5 py-3">
        {/* Category Name */}
        <h3
          className="
            line-clamp-2
            text-[13px]
            font-bold
            leading-[1.25]
            text-[var(--color-text)]
          "
        >
          {category.name}
        </h3>

        {/* Description */}
        {category.description && (
          <p
            className="
              mt-1
              line-clamp-1
              text-[10px]
              leading-[1.4]
              text-[var(--color-text-muted)]
            "
          >
            {category.description}
          </p>
        )}

        {/* View Action */}
        <div
          className="
            absolute
            bottom-3
            right-3.5
            overflow-hidden
          "
        >
          <span
            className="
              flex
              translate-y-1
              items-center
              gap-1
              text-[10px]
              font-semibold
              text-[var(--color-primary-dark)]
              opacity-0
              transition-all
              duration-300
              group-hover:translate-y-0
              group-hover:gap-1.5
              group-hover:opacity-100
            "
          >
            View
            <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </Link>
  );
}