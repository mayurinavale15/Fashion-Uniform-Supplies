export default function ContactRequestTable({
  requests = [],
  loading,
  onStatusChange,
  onDelete,
  onView,
}) {
  if (loading) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center gap-3">
        <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#E7DDD4] border-t-[#B24426]" />
        <p className="text-xs font-medium text-[#8A817B]">
          Fetching enquiries...
        </p>
      </div>
    );
  }

  if (!requests.length) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center p-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F9F4EF] text-[#B24426]">
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="1.8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>
        <h3 className="mt-3 text-sm font-semibold text-[#211711]">
          No matching requests
        </h3>
        <p className="mt-1 max-w-xs text-xs text-[#8A817B]">
          No customer inquiries match your current search or filter.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[860px] table-fixed border-collapse text-left">
        <thead>
          <tr className="border-b border-[#F0E8E1] bg-[#FDFBF9] text-[10px] font-bold uppercase tracking-wider text-[#8A817B]">
            <th className="w-[23%] py-3 pl-6 pr-3">Customer</th>
            <th className="w-[18%] px-3 py-3">Subject</th>
            <th className="w-[18%] px-3 py-3">Message Excerpt</th>
            <th className="w-[11%] px-3 py-3">Date</th>
            <th className="w-[10%] px-3 py-3">Status</th>
            <th className="w-[20%] py-3 pl-3 pr-6 text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#F0E8E1] text-xs">
          {requests.map((request) => (
            <tr
              key={request._id}
              className="group transition-colors duration-150 hover:bg-[#F9F4EF]/50"
            >
              {/* Customer */}
              <td className="max-w-0 py-3 pl-6 pr-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ECD8C4] text-xs font-bold text-[#7A2D16]">
                    {request.name?.charAt(0).toUpperCase() || "?"}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className="truncate font-semibold text-[#211711]"
                      title={request.name}
                    >
                      {request.name}
                    </p>
                    <p
                      className="truncate text-[11px] text-[#655B56]"
                      title={request.email}
                    >
                      {request.email}
                    </p>
                    {request.phone && (
                      <p className="truncate text-[10px] text-[#8A817B]">
                        {request.phone}
                      </p>
                    )}
                  </div>
                </div>
              </td>

              {/* Trimmed Subject */}
              <td className="max-w-0 px-3 py-3">
                <p
                  className="truncate font-medium text-[#211711]"
                  title={request.subject}
                >
                  {request.subject
                    ? request.subject.length > 22
                      ? `${request.subject.slice(0, 22)}...`
                      : request.subject
                    : "General Enquiry"}
                </p>
              </td>

              {/* Trimmed Message */}
              <td className="max-w-0 px-3 py-3">
                <p className="truncate text-[#655B56]" title={request.message}>
                  {request.message
                    ? request.message.length > 24
                      ? `${request.message.slice(0, 24)}...`
                      : request.message
                    : "—"}
                </p>
              </td>

              {/* Date */}
              <td className="whitespace-nowrap px-3 py-3 text-[11px] text-[#655B56]">
                {new Date(request.createdAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </td>

              {/* Status */}
              <td className="whitespace-nowrap px-3 py-3">
                <StatusBadge status={request.status} />
              </td>

              {/* Actions - Guaranteed Space */}
              <td className="whitespace-nowrap py-3 pl-3 pr-6 text-right">
                <div className="inline-flex items-center justify-end gap-1.5">
                  {/* View Button */}
                  <button
                    onClick={() => onView(request)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E7DDD4] bg-white px-2 py-1.5 text-[11px] font-semibold text-[#211711] shadow-sm transition hover:border-[#B24426] hover:bg-[#F9F4EF] hover:text-[#B24426]"
                  >
                    <svg
                      className="h-3 w-3"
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
                    <span>View</span>
                  </button>

                  {/* Status Dropdown */}
                  <div className="relative inline-block">
                    <select
                      value={request.status}
                      onChange={(e) =>
                        onStatusChange(request._id, e.target.value)
                      }
                      className="appearance-none rounded-lg border border-[#E7DDD4] bg-white py-1.5 pl-2 pr-5 text-[11px] font-medium text-[#655B56] shadow-sm transition hover:border-[#D6C8BD] focus:border-[#B24426] focus:outline-none"
                    >
                      <option value="new">New</option>
                      <option value="read">Read</option>
                      <option value="replied">Replied</option>
                      <option value="closed">Closed</option>
                    </select>
                    <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-1 text-[#8A817B]">
                      <svg
                        className="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => onDelete(request._id)}
                    title="Delete enquiry"
                    className="inline-flex items-center justify-center rounded-lg border border-[#F5C6C6] bg-white p-1.5 text-[#C62828] shadow-sm transition hover:bg-[#FDECEC]"
                  >
                    <svg
                      className="h-3 w-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    new: "bg-[#FFF4E0] text-[#ED9F22] border-[#FFE0A3]",
    read: "bg-[#E8F1FB] text-[#1976D2] border-[#BBDEFB]",
    replied: "bg-[#E8F5E9] text-[#2E7D32] border-[#C8E6C9]",
    closed: "bg-[#F5F5F5] text-[#575757] border-[#E7E7E7]",
  };

  const dots = {
    new: "bg-[#ED9F22]",
    read: "bg-[#1976D2]",
    replied: "bg-[#2E7D32]",
    closed: "bg-[#787878]",
  };

  const activeStyle = styles[status] || styles.new;
  const dotStyle = dots[status] || dots.new;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize ${activeStyle}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotStyle}`} />
      {status}
    </span>
  );
}
