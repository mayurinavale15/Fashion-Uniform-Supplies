export default function ContactRequestHeader() {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        {/* <div className="inline-flex items-center gap-2 rounded-full bg-[#FFE0A3]/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#7A2D16]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B24426]" />
          Communication
        </div> */}
        <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-[#211711] sm:text-3xl">
          Contact Requests
        </h1>
        <p className="mt-1 text-sm text-[#655B56]">
          Review, filter, and respond to incoming customer enquiries in
          real-time.
        </p>
      </div>
    </div>
  );
}
