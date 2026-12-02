import React from "react";
import { Plus } from "lucide-react";

export default function CategoryHeader({ onAddCategory }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        {/* <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F6EDE4] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8A3A14]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8A3A14]" />
          CATALOG & INVENTORY
        </div> */}
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#241812]">
          Categories
        </h1>
        <p className="mt-0.5 text-xs text-[#8C7B70]">
          Manage, organize, and filter product categories in real-time.
        </p>
      </div>

      <button
        type="button"
        onClick={onAddCategory}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8A3A14] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#6D2808] active:scale-[0.98]"
      >
        <Plus className="h-4 w-4" />
        <span>Add Category</span>
      </button>
    </div>
  );
}
