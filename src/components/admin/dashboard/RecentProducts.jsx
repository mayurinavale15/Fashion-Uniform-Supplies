import React from "react";
import { Package, ArrowUpRight } from "lucide-react";

export default function RecentProducts({ products = [] }) {
  return (
    <div className="flex flex-col rounded-2xl border border-[#E7DDD4] bg-white p-6 shadow-[0_4px_16px_rgba(36,24,18,0.06)]">
      <div className="mb-5 flex items-center justify-between border-b border-[#F0E8E1] pb-4">
        <div>
          <h2 className="text-sm font-bold tracking-tight text-[#241812]">
            Recent Products
          </h2>
          <p className="mt-0.5 text-[11px] text-[#8C7B70]">
            Latest additions to your catalog
          </p>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF6F2] text-[#8A3A14]">
          <Package className="h-4 w-4" />
        </div>
      </div>

      <div className="divide-y divide-[#F0E8E1]">
        {products.length === 0 ? (
          <p className="py-6 text-center text-xs text-[#8C7B70]">
            No recent products found.
          </p>
        ) : (
          products.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between py-3 first:pt-0 last:pb-0 transition hover:bg-[#FAF6F2]/40 rounded-lg px-1.5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7DDD4] bg-[#FAF4EF] text-[#8A3A14]">
                  {product.icon}
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-[#241812]">
                    {product.name}
                  </h3>
                  <p className="text-[10px] text-[#8C7B70]">
                    {product.category}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-[#8A3A14]">
                  ₹{Number(product.price || 0).toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
