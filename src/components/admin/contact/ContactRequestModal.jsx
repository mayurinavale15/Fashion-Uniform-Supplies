export default function ContactRequestModal({ request, onClose }) {
  if (!request) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]">
      {/* Compact Container */}
      <div className="w-full max-w-[420px] overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#6A2510] px-5 py-3 text-white">
          <h2 className="text-sm font-bold tracking-wide">
            Contact Request Details
          </h2>

          <button
            onClick={onClose}
            className="rounded-full p-1 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Compact Form Body */}
        <div className="space-y-3 p-4 sm:p-5">
          {/* Status & Date Tag */}
          <div className="flex items-center justify-between rounded-lg bg-[#F9F4EF] px-3 py-1.5 text-[11px] text-[#655B56]">
            <div>
              <span className="font-semibold text-[#211711]">Status: </span>
              <span className="font-bold uppercase tracking-wider text-[#B24426]">
                {request.status}
              </span>
            </div>
            <span>
              {new Date(request.createdAt).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>

          {/* Customer Name */}
          <div>
            <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#655B56]">
              Customer Name
            </label>
            <div className="w-full truncate rounded-xl border border-[#E7DDD4] bg-[#FDFBF9] px-3 py-2 text-xs font-semibold text-[#211711]">
              {request.name}
            </div>
          </div>

          {/* Email & Phone Grid */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#655B56]">
                Email Address
              </label>
              <div
                className="truncate rounded-xl border border-[#E7DDD4] bg-[#FDFBF9] px-3 py-2 text-xs text-[#211711]"
                title={request.email}
              >
                {request.email}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#655B56]">
                Phone
              </label>
              <div className="truncate rounded-xl border border-[#E7DDD4] bg-[#FDFBF9] px-3 py-2 text-xs text-[#211711]">
                {request.phone || "—"}
              </div>
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#655B56]">
              Subject
            </label>
            <div className="truncate rounded-xl border border-[#E7DDD4] bg-[#FDFBF9] px-3 py-2 text-xs text-[#211711]">
              {request.subject || "General Enquiry"}
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#655B56]">
              Message
            </label>
            <div className="max-h-24 overflow-y-auto break-words rounded-xl border border-[#E7DDD4] bg-[#FDFBF9] p-3 text-xs leading-relaxed text-[#211711]">
              {request.message}
            </div>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <a
              href={`mailto:${request.email}?subject=Re: ${encodeURIComponent(request.subject || "Your Enquiry")}`}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#9E3E0E] px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#7A2D16] active:scale-[0.98]"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>Reply</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="flex items-center justify-center rounded-xl bg-[#F2E8DE] px-3 py-2 text-xs font-semibold text-[#655B56] transition hover:bg-[#E7DDD4] hover:text-[#211711] active:scale-[0.98]"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
