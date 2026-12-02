import React from "react";
import { Trash2 } from "lucide-react";

const ConfirmModal = ({
  isOpen,
  title = "Delete Item?",
  message = "Are you sure you want to delete this? This cannot be undone.",
  itemName,
  onConfirm,
  onCancel,
  loading = false,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onCancel();
        }
      }}
    >
      {/* Centered Modal Card */}
      <div
        className="w-full max-w-[390px] overflow-hidden rounded-[2rem] bg-white p-7 text-center shadow-2xl animate-in fade-in zoom-in-95 duration-150"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {/* Centered Trash Icon Badge */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FCECEE] text-[#B83232]">
          <Trash2 className="h-6 w-6 stroke-[1.8]" />
        </div>

        {/* Title */}
        <h2 className="mt-4 text-lg font-bold tracking-tight text-[#211711]">
          {title}
        </h2>

        {/* Message */}
        <p className="mt-2 text-xs leading-relaxed text-[#655B56]">
          {message}
          {itemName && (
            <>
              {" "}
              <span className="font-bold text-[#7A2D16]">"{itemName}"</span>?
              This cannot be undone.
            </>
          )}
        </p>

        {/* Action Buttons */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="flex items-center justify-center gap-1.5 rounded-2xl bg-[#7A2411] px-4 py-3 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#631D0E] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                <span>Deleting...</span>
              </>
            ) : (
              <span>Yes, Delete</span>
            )}
          </button>

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="flex items-center justify-center rounded-2xl bg-[#F4ECE4] px-4 py-3 text-xs font-semibold text-[#655B56] transition-all hover:bg-[#EAE0D6] hover:text-[#211711] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
