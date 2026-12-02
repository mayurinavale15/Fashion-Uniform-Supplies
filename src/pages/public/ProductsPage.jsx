import { useState, useEffect } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import ProductSearch from "../../components/product/ProductSearch";
import ProductCategoryFilter from "../../components/product/ProductCategoryFilter";
import ProductGrid from "../../components/product/ProductGrid";

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all"
  );

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "all");
  }, [searchParams]);

  /*
   * Scroll to products section when coming from
   * CategoryPreview or another link using #products
   */
  useEffect(() => {
    if (location.hash === "#products") {
      const timer = setTimeout(() => {
        const element = document.getElementById("products");

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [location]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);

    const params = new URLSearchParams(searchParams);

    if (categoryId === "all") {
      params.delete("category");
    } else {
      params.set("category", categoryId);
    }

    setSearchParams(params);
  };

  return (
    <main className="w-full">
      {/* Products Hero */}
      <section
        className="
          relative
          overflow-hidden
          bg-gradient-to-br
          from-[var(--color-hero-start)]
          via-[var(--color-hero-middle)]
          to-[var(--color-hero-end)]
          py-16
          sm:py-20
          lg:py-24
        "
      >
        {/* Decorative glow blobs */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -right-20
            -top-20
            h-96
            w-96
            rounded-full
            bg-white/10
            blur-3xl
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -bottom-20
            left-1/4
            h-80
            w-80
            rounded-full
            bg-[var(--color-accent)]/15
            blur-3xl
          "
        />

        <div
          className="
            relative
            mx-auto
            w-full
            max-w-7xl
            px-5
            sm:px-6
            lg:px-8
          "
        >
          <div className="max-w-3xl">
            {/* Hero Badge */}
            <span
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                bg-[var(--color-primary-light)]
                px-4
                py-1.5
                text-xs
                font-bold
                tracking-[0.18em]
                text-[var(--color-background)]
                shadow-sm
              "
            >
              <span
                className="
                  h-1.5
                  w-1.5
                  animate-pulse
                  rounded-full
                  bg-[var(--color-background)]
                "
              />

              OUR PRODUCTS
            </span>

            {/* Hero Heading */}
            <h1
              className="
                mt-6
                text-4xl
                font-extrabold
                leading-tight
                tracking-tight
                text-[var(--color-text-light)]
                sm:text-5xl
                lg:text-6xl
              "
            >
              Quality products,{" "}
              <span className="text-[var(--color-accent)]">
                ready to supply.
              </span>
            </h1>

            {/* Hero Description */}
            <p
              className="
                mt-6
                max-w-2xl
                text-base
                leading-7
                text-[var(--color-text-light)]
                opacity-90
                sm:text-lg
              "
            >
              Explore our collection of Corporate Uniforms, T-Shirts,
Shirts, Safety Jackets and Aprons for businesses and
organizations.
            </p>

            {/* Hero Highlights */}
            <div
              className="
                mt-8
                flex
                flex-wrap
                items-center
                gap-x-6
                gap-y-2
                text-xs
                text-white/85
                sm:text-sm
              "
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle2
                  size={16}
                  className="text-[var(--color-accent)]"
                />
                Clothing & Uniforms
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2
                  size={16}
                  className="text-[var(--color-accent)]"
                />
                Multiple Product Categories
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2
                  size={16}
                  className="text-[var(--color-accent)]"
                />
                Customer Support
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filters + Product Grid */}
      <section
        id="products"
        className="
          w-full
          scroll-mt-20
          bg-[var(--color-background)]
          px-6
          py-14
          sm:px-8
          lg:px-10
        "
      >
        <div
          className="
            mx-auto
            w-full
            max-w-[1272px]
          "
        >
          {/* Catalog Heading */}
          <div className="mb-8">
            <span
              className="
                inline-flex
                items-center
                rounded-full
                bg-[var(--color-surface-muted)]
                px-3
                py-1
                text-[11px]
                font-semibold
                uppercase
                tracking-[0.16em]
                text-[var(--color-primary)]
              "
            >
              Product Catalog
            </span>

            <h2
              className="
                mt-3
                text-2xl
                font-bold
                tracking-tight
                text-[var(--color-text)]
                sm:text-3xl
              "
            >
              Explore Our Product
            </h2>

            <p
              className="
                mt-2
                max-w-2xl
                text-sm
                leading-6
                text-[var(--color-text-secondary)]
                sm:text-base
              "
            >
              Browse our categories and find the right products for
              your business needs.
            </p>
          </div>

          {/* Filters */}
          <div
            className="
              flex
              flex-col
              gap-5
              lg:flex-row
              lg:items-center
              lg:justify-between
            "
          >
            {/* Category Scroller */}
            <div
              className="
                min-w-0
                flex-1
                overflow-x-auto
                scrollbar-hide
              "
            >
              <div className="w-max min-w-full">
                <ProductCategoryFilter
                  selectedCategory={selectedCategory}
                  onCategoryChange={handleCategoryChange}
                />
              </div>
            </div>

            {/* Search */}
            <div className="w-full shrink-0 lg:w-[315px]">
              <ProductSearch
                value={searchTerm}
                onChange={setSearchTerm}
              />
            </div>
          </div>

          {/* Products */}
          <div className="mt-8">
            <ProductGrid
              selectedCategory={selectedCategory}
              searchTerm={searchTerm}
            />
          </div>
        </div>
      </section>
    </main>
  );
}