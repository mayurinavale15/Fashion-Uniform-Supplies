import React from "react";
import { Layers } from "lucide-react";

export default function CategoryStats({ categories = [] }) {
  const maxProducts = Math.max(
    ...categories.map((category) => category.count),
    1,
  );

  return (
    <div className="flex flex-col rounded-2xl border border-[#E7DDD4] bg-white p-6 shadow-[0_4px_16px_rgba(36,24,18,0.06)]">
      <div className="mb-5 flex items-center justify-between border-b border-[#F0E8E1] pb-4">
        <div>
          <h2 className="text-sm font-bold tracking-tight text-[#241812]">
            Products by Category
          </h2>
          <p className="mt-0.5 text-[11px] text-[#8C7B70]">
            Distribution across inventory
          </p>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF6F2] text-[#8A3A14]">
          <Layers className="h-4 w-4" />
        </div>
      </div>

      <div className="space-y-4">
        {categories.length === 0 ? (
          <p className="py-6 text-center text-xs text-[#8C7B70]">
            No category distribution available.
          </p>
        ) : (
          categories.map((category) => {
            const percentage = (category.count / maxProducts) * 100;

            return (
              <div key={category.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-[#4A3B32]">
                    <span className="text-[#8C7B70]">{category.icon}</span>
                    {category.name}
                  </span>
                  <span className="rounded-md bg-[#FAF4EF] px-2 py-0.5 text-[11px] font-bold text-[#8A3A14]">
                    {category.count} items
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3EDE8]">
                  <div
                    className="h-full rounded-full bg-[#8A3A14] transition-all duration-500 ease-out"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
