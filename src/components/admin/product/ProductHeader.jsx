import React from "react";

const ProductHeader = ({ totalProducts, onAddProduct }) => {
  return (
    <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#211711]">
          Products
        </h1>

        <p className="mt-1 text-xs text-[#8A817B]">
          {totalProducts} total products
        </p>
      </div>

      <button
        type="button"
        onClick={onAddProduct}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#B24426] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_4px_12px_rgba(36,24,18,0.08)] transition hover:bg-[#7A2D16] focus:outline-none focus:ring-2 focus:ring-[#FFD080]"
      >
        <span className="text-sm">+</span>
        Add Product
      </button>
    </div>
  );
};

export default ProductHeader;
