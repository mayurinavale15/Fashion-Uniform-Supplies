import React from "react";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products, onEdit, onDelete }) => {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-[#E7DDD4] bg-white px-6 py-16 text-center shadow-[0_4px_16px_rgba(36,24,18,0.06)]">
        <div className="text-4xl">📦</div>

        <h3 className="mt-3 text-sm font-semibold text-[#211711]">
          No products found
        </h3>

        <p className="mt-1 text-xs text-[#8A817B]">
          Try changing your search or category filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product._id || product.id}
          product={product}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ProductGrid;