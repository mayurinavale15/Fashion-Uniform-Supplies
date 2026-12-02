export default function ContactRequestFilters({
  search,
  setSearch,
  status,
  setStatus,
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-[#F0E8E1] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      {/* Search Input with Integrated Icon & Clear Trigger */}
      <div className="relative w-full sm:max-w-md">
        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#8A817B]">
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by customer, email or topic..."
          className="w-full rounded-xl border border-[#E7DDD4] bg-[#F9F4EF]/60 py-2.5 pl-10 pr-9 text-sm text-[#211711] placeholder:text-[#8A817B] transition-all hover:border-[#D6C8BD] focus:border-[#B24426] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#B24426]/10"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-xs font-medium text-[#8A817B] hover:text-[#211711]"
          >
            ✕
          </button>
        )}
      </div>

      {/* Status Custom Styled Select */}
      <div className="relative w-full sm:w-auto">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full appearance-none rounded-xl border border-[#E7DDD4] bg-[#F9F4EF]/60 py-2.5 pl-4 pr-10 text-sm font-medium text-[#211711] transition-all hover:border-[#D6C8BD] focus:border-[#B24426] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#B24426]/10 sm:w-44"
        >
          <option value="all">All Statuses</option>
          <option value="new">● New</option>
          <option value="read">● Read</option>
          <option value="replied">● Replied</option>
          <option value="closed">● Closed</option>
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-[#8A817B]">
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}
