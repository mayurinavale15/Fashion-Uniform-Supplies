export default function ContactRequestStats({ requests = [] }) {
  const stats = [
    {
      title: "Total Requests",
      value: requests.length,
      icon: (
        <svg
          className="h-5 w-5 text-[#B24426]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
      ),
      bg: "bg-[#F9F4EF]",
    },
    {
      title: "New Enquiries",
      value: requests.filter((r) => r.status === "new").length,
      icon: (
        <svg
          className="h-5 w-5 text-[#ED9F22]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      bg: "bg-[#FFF4E0]",
    },
    {
      title: "Read / Reviewed",
      value: requests.filter((r) => r.status === "read").length,
      icon: (
        <svg
          className="h-5 w-5 text-[#1976D2]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
          />
        </svg>
      ),
      bg: "bg-[#E8F1FB]",
    },
    {
      title: "Replied",
      value: requests.filter((r) => r.status === "replied").length,
      icon: (
        <svg
          className="h-5 w-5 text-[#2E7D32]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
          />
        </svg>
      ),
      bg: "bg-[#E8F5E9]",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-[#E7DDD4] bg-white p-5 shadow-[0_4px_16px_rgba(36,24,18,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(36,24,18,0.10)]"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8A817B]">
              {stat.title}
            </p>
            <p className="mt-1.5 text-2xl font-bold tracking-tight text-[#211711] sm:text-3xl">
              {stat.value}
            </p>
          </div>
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg} transition-transform duration-200 group-hover:scale-110`}
          >
            {stat.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
