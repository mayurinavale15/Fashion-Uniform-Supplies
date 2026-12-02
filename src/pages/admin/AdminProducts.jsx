import { useEffect, useMemo, useState } from "react";

import ProductHeader from "../../components/admin/product/ProductHeader";
import ProductFilters from "../../components/admin/product/ProductFilters";
import ProductGrid from "../../components/admin/product/ProductGrid";
import ProductModal from "../../components/admin/product/ProductModal";
import DeleteProductModal from "../../components/admin/product/DeleteProductModal";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImage,
} from "../../api/productApi";

import { getCategories } from "../../api/categoryApi";

const PRODUCTS_PER_PAGE = 20;

const AdminProducts = () => {
  /* ============================================
     PRODUCTS
  ============================================ */

  const [products, setProducts] = useState([]);

  const [totalProducts, setTotalProducts] = useState(0);

  const [currentPage, setCurrentPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  /* ============================================
     CATEGORIES
  ============================================ */

  const [categories, setCategories] = useState([]);

  /* ============================================
     UI STATES
  ============================================ */

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  /* ============================================
     FILTERS
  ============================================ */

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  /* ============================================
     MODALS
  ============================================ */

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  const [editingProduct, setEditingProduct] = useState(null);

  const [deleteTarget, setDeleteTarget] = useState(null);

  /* ============================================
     FETCH PRODUCTS
  ============================================ */

  const fetchProducts = async (page = currentPage) => {
    try {
      setLoading(true);

      console.log("=================================");
      console.log("📦 FETCHING PRODUCTS");
      console.log("Page:", page);
      console.log("Limit:", PRODUCTS_PER_PAGE);
      console.log("Search:", search);
      console.log("Category:", selectedCategory);
      console.log("=================================");

      const response = await getProducts({
        page,
        limit: PRODUCTS_PER_PAGE,
        search,
        category: selectedCategory,
      });

      console.log("📦 PRODUCT API RESPONSE:", response);

      const productData = response?.data || [];

      const total = Number(response?.total) || 0;

      const pages = Number(response?.totalPages) || 1;

      console.log("📦 Products on current page:", productData.length);

      console.log("📦 Total products:", total);

      console.log("📦 Total pages:", pages);

      setProducts(productData);

      setTotalProducts(total);

      setTotalPages(pages);

      setCurrentPage(Number(response?.currentPage) || page);
    } catch (err) {
      console.error("❌ Failed to fetch products:", err);

      alert(err.response?.data?.message || "Data load nahi ho payi.");
    } finally {
      setLoading(false);
    }
  };

  /* ============================================
     FETCH CATEGORIES
  ============================================ */

  const fetchCategories = async () => {
    try {
      const categoriesData = await getCategories();

      setCategories(categoriesData);
    } catch (err) {
      console.error("❌ Failed to fetch categories:", err);
    }
  };

  /* ============================================
     INITIAL LOAD
  ============================================ */

  useEffect(() => {
    fetchCategories();
  }, []);

  /* ============================================
     FETCH WHEN PAGE / FILTER CHANGES
  ============================================ */

  useEffect(() => {
    fetchProducts(currentPage);
  }, [currentPage, search, selectedCategory]);

  /* ============================================
     CATEGORY NAMES
  ============================================ */

  // const categoryNames = useMemo(
  //   () => categories.map((category) => category.name),
  //   [categories],
  // );

  const categoryOptions = useMemo(
  () => categories.map((category) => ({
    _id: category._id,
    name: category.name,
  })),
  [categories],
);
  /* ============================================
     ADD PRODUCT
  ============================================ */

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsProductModalOpen(true);
  };

  /* ============================================
     EDIT PRODUCT
  ============================================ */

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setIsProductModalOpen(true);
  };

  /* ============================================
     SAVE PRODUCT
  ============================================ */

  const handleSaveProduct = async (formData) => {
    try {
      setSaving(true);

      let imageUrl = editingProduct?.image || "";

      /* Upload new image */
      if (formData.imageFile) {
        imageUrl = await uploadProductImage(formData.imageFile);
      }

      const payload = {
        name: formData.name,
        brand: formData.brand || "",
        category: formData.category,
        price: formData.price,
        unit: formData.unit,
        description: formData.description,
        status: formData.status,
        image: imageUrl,
      };

      /* ========================================
         UPDATE
      ======================================== */

      if (editingProduct) {
        const updated = await updateProduct(editingProduct._id, payload);

        setProducts((prev) =>
          prev.map((product) =>
            product._id === editingProduct._id ? updated : product,
          ),
        );

        console.log("✅ Product updated:", updated);
      } else {

      /* ========================================
         CREATE
      ======================================== */
        const created = await createProduct(payload);

        console.log("✅ Product created:", created);

        /*
         * Instead of manually inserting the product
         * into the current page, reload the current
         * page from the backend.
         *
         * This keeps pagination accurate.
         */

        await fetchProducts(1);
      }

      setIsProductModalOpen(false);
      setEditingProduct(null);
    } catch (err) {
      console.error("❌ Save failed:", err);

      const msg =
        err.response?.data?.errors?.join(", ") ||
        err.response?.data?.message ||
        "Save nahi ho paya.";

      alert(msg);
    } finally {
      setSaving(false);
    }
  };

  /* ============================================
     DELETE PRODUCT
  ============================================ */

  const handleDeleteProduct = async () => {
    if (!deleteTarget) return;

    try {
      await deleteProduct(deleteTarget._id);

      console.log("🗑️ Product deleted:", deleteTarget._id);

      /*
       * If deleting the last product on a page,
       * move to previous page.
       */

      if (products.length === 1 && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      } else {
        await fetchProducts(currentPage);
      }
    } catch (err) {
      console.error("❌ Delete failed:", err);

      alert(err.response?.data?.message || "Delete nahi ho paya.");
    } finally {
      setDeleteTarget(null);
    }
  };

  /* ============================================
     PAGE NUMBERS
  ============================================ */

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  /* ============================================
     RENDER
  ============================================ */

  return (
    <div>
      {/* ========================================
          HEADER
      ======================================== */}

      <ProductHeader
        totalProducts={totalProducts}
        onAddProduct={handleAddProduct}
      />

      {/* ========================================
          FILTERS
      ======================================== */}

      <ProductFilters
        search={search}
        onSearchChange={(value) => {
          setSearch(value);

          /*
           * When searching, always start
           * from page 1.
           */
          setCurrentPage(1);
        }}
        selectedCategory={selectedCategory}
        onCategoryChange={(value) => {
          setSelectedCategory(value);

          /*
           * When changing category, start
           * from page 1.
           */
          setCurrentPage(1);
        }}
        categories={categoryOptions}
      />

      {/* ========================================
          PRODUCTS
      ======================================== */}

      {loading ? (
        <div className="py-16 text-center text-xs text-[#8A817B]">
          Loading products...
        </div>
      ) : products.length === 0 ? (
        <div className="py-16 text-center text-sm text-[#8A817B]">
          No products found.
        </div>
      ) : (
        <>
          <ProductGrid
            products={products}
            onEdit={handleEditProduct}
            onDelete={setDeleteTarget}
          />

          {/* ======================================
              PAGINATION
          ====================================== */}

          {totalPages > 1 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 pb-8">
              {/* PREVIOUS */}

              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
                className="
                  rounded-lg
                  border
                  border-[#E7DDD4]
                  bg-white
                  px-4
                  py-2
                  text-sm
                  font-semibold
                  text-[#5F5148]
                  transition
                  hover:bg-[#F8F3EE]
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                Previous
              </button>

              {/* PAGE NUMBERS */}

              {pageNumbers.map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`
                    h-9
                    min-w-9
                    rounded-lg
                    border
                    px-3
                    text-sm
                    font-semibold
                    transition

                    ${
                      currentPage === page
                        ? "border-[#8A3A14] bg-[#8A3A14] text-white"
                        : "border-[#E7DDD4] bg-white text-[#5F5148] hover:bg-[#F8F3EE]"
                    }
                  `}
                >
                  {page}
                </button>
              ))}

              {/* NEXT */}

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
                className="
                  rounded-lg
                  border
                  border-[#E7DDD4]
                  bg-white
                  px-4
                  py-2
                  text-sm
                  font-semibold
                  text-[#5F5148]
                  transition
                  hover:bg-[#F8F3EE]
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                Next
              </button>
            </div>
          )}

          {/* ======================================
              PAGINATION INFO
          ====================================== */}

          <div className="pb-6 text-center text-xs text-[#8A817B]">
            Showing{" "}
            <span className="font-semibold text-[#5F5148]">
              {(currentPage - 1) * PRODUCTS_PER_PAGE + 1}
            </span>{" "}
            -{" "}
            <span className="font-semibold text-[#5F5148]">
              {Math.min(currentPage * PRODUCTS_PER_PAGE, totalProducts)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[#5F5148]">
              {totalProducts}
            </span>{" "}
            products
          </div>
        </>
      )}

      {/* ========================================
          PRODUCT MODAL
      ======================================== */}

      <ProductModal
        isOpen={isProductModalOpen}
        product={editingProduct}
        categories={categories}
        saving={saving}
        onClose={() => {
          setIsProductModalOpen(false);
          setEditingProduct(null);
        }}
        onSave={handleSaveProduct}
      />

      {/* ========================================
          DELETE MODAL
      ======================================== */}

      <DeleteProductModal
        product={deleteTarget}
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteProduct}
      />
    </div>
  );
};

export default AdminProducts;
