import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductHeader from "../product/ProductHeader";
import ProductGrid from "../product/ProductGrid";

export default function Products() {
  return (
    <section
      id="products-preview"
      className="
        min-h-screen
        bg-[var(--color-background)]
        py-14
      "
    >
      <div className="mx-auto max-w-6xl px-6">
        <ProductHeader />

        {/* Products (Limit 6) */}
        <div className="mt-8">
          <ProductGrid limit={6} />
        </div>

        {/* View All Products */}
        <div className="mt-12 flex justify-center">
          <Link
            to="/products"
            className="
              group
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-[var(--color-primary)]
              bg-[var(--color-primary)]
              px-6
              py-3
              text-sm
              font-semibold
              text-white
              shadow-sm
              transition-all
              duration-200
              hover:-translate-y-0.5
              hover:border-[var(--color-primary-light)]
              hover:bg-[var(--color-primary-light)]
              hover:shadow-md
              active:translate-y-0
            "
          >
            <span className="text-white">Explore Entire Catalog</span>

            <ArrowRight
              size={16}
              strokeWidth={2}
              className="
                text-white
                transition-transform
                duration-200
                group-hover:translate-x-1
              "
            />
          </Link>
        </div>
      </div>
    </section>
  );
}