import React from "react";

const DeleteProductModal = ({ product, isOpen, onClose, onConfirm }) => {
  if (!isOpen || !product) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#211711]/55 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-[0_20px_50px_rgba(36,24,18,0.12)]">
        {/* Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FDECEC] text-3xl">
          🗑️
        </div>

        {/* Content */}
        <div className="mt-5 text-center">
          <h2 className="text-xl font-bold text-[#211711]">Delete Product?</h2>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#655B56]">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-[#7A2D16]">
              "{product.name}"
            </span>
            ? This cannot be undone.
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-[#7A2D16] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#5E2110]"
          >
            Yes, Delete
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#F0E8E1] px-4 py-3 text-sm font-semibold text-[#655B56] transition hover:bg-[#E7DDD4]"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteProductModal;
