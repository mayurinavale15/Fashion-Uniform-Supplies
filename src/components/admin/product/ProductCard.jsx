import React from "react";

const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http") || path.startsWith("blob:")) return path;
  return `${import.meta.env.VITE_API_URL.replace("/api/v1", "")}${path}`;
};

const ProductCard = ({ product, onEdit, onDelete }) => {
  return (
    <div className="group overflow-hidden rounded-xl border border-[#E7DDD4] bg-white shadow-[0_4px_16px_rgba(36,24,18,0.06)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(36,24,18,0.12)]">
      {/* Image Container */}
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden bg-[#ECD8C4] p-2">
        {product.image ? (
          <img
            src={getImageUrl(product.image)}
            alt={product.name}
            className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-5xl">📦</span>
          </div>
        )}

        {/* Status */}
        {product.status === "Inactive" && (
          <div className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-[#C62828] shadow-sm">
            Inactive
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        {/* Category + Brand */}
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#F9F4EF] px-2 py-1 text-[9px] font-semibold text-[#B24426]">
            {product.category?.name || "—"}
          </span>

          <span className="truncate text-[9px] text-[#8A817B]">
            {typeof product.brand === "string"
              ? product.brand || "—"
              : product.brand?.name || "—"}
          </span>
        </div>

        {/* Name */}
        <h3
          className="truncate text-xs font-semibold text-[#211711]"
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Description */}
        <p
          className="mt-1 h-8 overflow-hidden text-[9px] leading-4 text-[#655B56]"
          title={product.description}
        >
          {product.description}
        </p>

        {/* Bottom */}
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="text-sm font-bold text-[#7A2D16]">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </p>

          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => onEdit(product)}
              className="rounded-md bg-[#A45E08] px-2.5 py-1.5 text-[9px] font-semibold text-white transition hover:bg-[#7A2D16]"
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(product)}
              className="rounded-md bg-[#FDECEC] px-2.5 py-1.5 text-[9px] font-semibold text-[#C62828] transition hover:bg-[#F8DADA]"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;