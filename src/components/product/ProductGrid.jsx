import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import ProductDetailModal from "./ProductDetailModal";
import { getPublicProducts } from "../../api/productApi";

const PRODUCTS_PER_PAGE = 20;

export default function ProductGrid({
  selectedCategory = "all",
  searchTerm = "",
  limit,
}) {
  const isPreviewMode = Boolean(limit);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  /*
   * Reset pagination whenever category/search changes.
   * This only applies to the full products page.
   */
  useEffect(() => {
    if (!isPreviewMode) {
      setCurrentPage(1);
    }
  }, [selectedCategory, searchTerm, isPreviewMode]);

  /*
   * Fetch products
   */
  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getPublicProducts({
          page: isPreviewMode ? 1 : currentPage,
          limit: isPreviewMode ? limit : PRODUCTS_PER_PAGE,
          search: isPreviewMode ? "" : searchTerm,
          category: isPreviewMode ? "all" : selectedCategory,
        });

        if (cancelled) return;

        setProducts(response.data || []);
        setTotalProducts(response.total || 0);
        setTotalPages(response.totalPages || 1);
      } catch (err) {
        if (cancelled) return;

        console.error("Failed to load products:", err);
        setError("Failed to load products. Please try again.");
        setProducts([]);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    /*
     * Debounce for search
     */
    const timer = setTimeout(
      fetchProducts,
      isPreviewMode ? 0 : 350
    );

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [currentPage, selectedCategory, searchTerm, limit, isPreviewMode]);

  /*
   * Loading state
   */
  if (loading) {
    return (
      <div className="col-span-full flex justify-center py-16">
        <div className="flex items-center gap-3 text-sm text-[var(--color-text-muted)]">
          <span
            className="
              h-4
              w-4
              animate-spin
              rounded-full
              border-2
              border-[var(--color-border)]
              border-t-[var(--color-primary)]
            "
          />
          <span>Loading products...</span>
        </div>
      </div>
    );
  }

  /*
   * Error state
   */
  if (error) {
    return (
      <div className="col-span-full py-16 text-center">
        <p className="text-sm font-semibold text-[var(--color-error)]">
          {error}
        </p>
      </div>
    );
  }

  /*
   * Empty state
   */
  if (products.length === 0) {
    return (
      <div className="col-span-full py-16 text-center">
        <p className="text-sm font-semibold text-[var(--color-text)]">
          No products found
        </p>
        <p className="mt-1 text-xs text-[var(--color-text-muted)]">
          Try another search or category.
        </p>
      </div>
    );
  }

  /*
   * Page number generation
   */
  const getPageNumbers = () => {
    const pages = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }

    pages.push(1);

    if (currentPage > 3) {
      pages.push("...");
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);

    return pages;
  };

  return (
    <>
      {/* Product Grid (3 cards per row on desktop) */}
      <div
        className="
          grid
          grid-cols-1
          gap-6
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onClick={setSelectedProduct}
          />
        ))}
      </div>

      {/* Pagination - Full Products Page Only */}
      {!isPreviewMode && totalPages > 1 && (
        <div className="mt-12 flex flex-col items-center gap-4">
          <p className="text-xs text-[var(--color-text-muted)]">
            Showing{" "}
            <span className="font-semibold text-[var(--color-text-secondary)]">
              {(currentPage - 1) * PRODUCTS_PER_PAGE + 1}
            </span>{" "}
            –
            <span className="font-semibold text-[var(--color-text-secondary)]">
              {" "}
              {Math.min(
                currentPage * PRODUCTS_PER_PAGE,
                totalProducts
              )}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[var(--color-text-secondary)]">
              {totalProducts}
            </span>{" "}
            products
          </p>

          <nav
            aria-label="Product pagination"
            className="flex items-center gap-1.5"
          >
            {/* Previous */}
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((page) => Math.max(page - 1, 1))
              }
              className="
                flex
                h-9
                min-w-9
                items-center
                justify-center
                rounded-lg
                border
                border-[var(--color-border)]
                bg-[var(--color-surface)]
                px-3
                text-xs
                font-semibold
                text-[var(--color-text-secondary)]
                transition-all
                hover:border-[var(--color-primary-light)]
                hover:text-[var(--color-primary)]
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >
              ←
            </button>

            {/* Pages */}
            {getPageNumbers().map((page, index) => {
              if (page === "...") {
                return (
                  <span
                    key={`ellipsis-${index}`}
                    className="
                      flex
                      h-9
                      min-w-9
                      items-center
                      justify-center
                      text-xs
                      text-[var(--color-text-muted)]
                    "
                  >
                    ...
                  </span>
                );
              }

              const isActive = currentPage === page;

              return (
                <button
                  key={page}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setCurrentPage(page)}
                  className={`
                    flex
                    h-9
                    min-w-9
                    items-center
                    justify-center
                    rounded-lg
                    border
                    px-3
                    text-xs
                    font-semibold
                    transition-all
                    ${
                      isActive
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-sm"
                        : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
                    }
                  `}
                >
                  {page}
                </button>
              );
            })}

            {/* Next */}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(page + 1, totalPages)
                )
              }
              className="
                flex
                h-9
                min-w-9
                items-center
                justify-center
                rounded-lg
                border
                border-[var(--color-border)]
                bg-[var(--color-surface)]
                px-3
                text-xs
                font-semibold
                text-[var(--color-text-secondary)]
                transition-all
                hover:border-[var(--color-primary-light)]
                hover:text-[var(--color-primary)]
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >
              →
            </button>
          </nav>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}