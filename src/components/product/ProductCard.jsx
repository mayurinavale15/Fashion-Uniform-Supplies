import { Package } from "lucide-react";
import { getImageUrl } from "../../utils/getImageUrl";

export default function ProductCard({ product, onClick }) {
  const hasPrice = Number(product.price) > 0;

  return (
    <article
      onClick={() => onClick?.(product)}
      className="group cursor-pointer overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <div className="flex h-52 w-full items-center justify-center overflow-hidden bg-[var(--color-product-image-light)] p-2">
        {product.image ? (
          <img
            src={getImageUrl(product.image)}
            alt={product.name}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <Package
            className="h-10 w-10 text-[var(--color-text-muted)]"
            strokeWidth={1.5}
          />
        )}
      </div>

      <div className="px-3 py-3">
        <span className="inline-block rounded-full bg-[var(--color-surface-muted)] px-2 py-1 text-[9px] font-semibold text-[var(--color-primary-dark)]">
          {product.category?.name || "Uncategorized"}
        </span>

        <h3 className="mt-2 text-xs font-semibold text-[var(--color-text)]">
          {product.name}
        </h3>

        {hasPrice && (
          <>
            <p className="mt-1 text-sm font-bold text-[var(--color-primary-dark)]">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </p>

            <p className="mt-0.5 text-[9px] text-[var(--color-text-muted)]">
              / {product.unit}
            </p>
          </>
        )}
      </div>
    </article>
  );
}