import React from "react";
import { Edit2, Trash2, ImageOff } from "lucide-react";

export default function CategoryTable({
  categories = [],
  loading = false,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="py-16 text-center text-xs font-medium text-[#8C7B70]">
        Loading categories...
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="py-16 text-center text-xs font-medium text-[#8C7B70]">
        No categories found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-[#E7DDD4] bg-[#FDFBF9] text-[10px] font-bold uppercase tracking-wider text-[#8C7B70]">
            <th className="py-3.5 pl-6 pr-4">Image</th>
            <th className="px-4 py-3.5">Category</th>
            <th className="px-4 py-3.5">Description</th>
            <th className="px-4 py-3.5">Status</th>
            <th className="py-3.5 pl-4 pr-6 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0E8E1] text-xs text-[#241812]">
          {categories.map((cat) => {
            const isActive = cat.status === "Active";

            return (
              <tr
                key={cat.id || cat._id}
                className="transition hover:bg-[#FAF6F2]"
              >
                {/* Image */}
                <td className="py-3 pl-6 pr-4">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-10 w-10 rounded-xl border border-[#E7DDD4] object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7DDD4] bg-[#F6EDE4] text-[#8C7B70]">
                      <ImageOff className="h-4 w-4" />
                    </div>
                  )}
                </td>

                {/* Name */}
                <td className="px-4 py-3 font-semibold text-[#241812]">
                  {cat.name}
                </td>

                {/* Description */}
                <td className="max-w-xs truncate px-4 py-3 text-[#735F54]">
                  {cat.description || "—"}
                </td>

                {/* Status */}
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      isActive
                        ? "bg-[#EBF7EE] text-[#2E7D32]"
                        : "bg-[#F5F5F5] text-[#757575]"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? "bg-[#2E7D32]" : "bg-[#757575]"
                      }`}
                    />
                    {cat.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="py-3 pl-4 pr-6 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(cat)}
                      className="rounded-lg p-1.5 text-[#8C7B70] transition hover:bg-[#EFE5DC] hover:text-[#241812]"
                      title="Edit Category"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(cat)}
                      className="rounded-lg p-1.5 text-[#8C7B70] transition hover:bg-[#FDE8E8] hover:text-[#DC2626]"
                      title="Delete Category"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
