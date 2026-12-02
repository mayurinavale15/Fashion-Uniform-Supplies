import React from "react";
import { Search, ChevronDown } from "lucide-react";

export default function CategoryFilters({
  search,
  setSearch,
  status,
  setStatus,
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E7DDD4] p-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Search Input */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A69B95]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by category name or description..."
          className="w-full rounded-xl border border-[#E7DDD4] bg-[#FBF9F7] py-2 pl-9 pr-4 text-xs text-[#241812] placeholder-[#A69B95] outline-none transition focus:border-[#8A3A14] focus:bg-white"
        />
      </div>

      {/* Status Filter */}
      <div className="relative min-w-[150px]">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full appearance-none rounded-xl border border-[#E7DDD4] bg-[#FBF9F7] py-2 pl-4 pr-9 text-xs font-medium text-[#241812] outline-none transition cursor-pointer focus:border-[#8A3A14] focus:bg-white"
        >
          <option value="all">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7B70]" />
      </div>
    </div>
  );
}
