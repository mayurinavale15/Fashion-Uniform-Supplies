import React from "react";

const ProductFilters = ({
  search,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
}) => {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row">
      {/* Search */}
      <div className="relative flex-1">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#8A817B]">
          ⌕
        </span>

        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-lg border border-[#E7DDD4] bg-white py-2.5 pl-9 pr-4 text-xs text-[#211711] outline-none transition placeholder:text-[#8A817B] focus:border-[#B24426] focus:ring-2 focus:ring-[#B24426]/10"
        />
      </div>

      {/* Category */}
      <div className="relative">
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full min-w-[145px] appearance-none rounded-lg border border-[#E7DDD4] bg-white px-4 py-2.5 pr-9 text-xs font-medium text-[#211711] outline-none transition focus:border-[#B24426] focus:ring-2 focus:ring-[#B24426]/10 sm:w-auto"
        >
          <option value="All Categories">All Categories</option>

          {/* {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))} */}

          {categories.map((category) => (
  <option key={category._id} value={category._id}>
    {category.name}
  </option>
))}
        </select>

        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#655B56]">
          ⌄
        </span>
      </div>
    </div>
  );
};

export default ProductFilters;
