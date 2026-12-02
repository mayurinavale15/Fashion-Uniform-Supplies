export default function TrustHeader() {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {/* Eyebrow */}
      <span
        className="inline-flex items-center px-3 py-1 text-[10px] font-bold tracking-widest"
        style={{
          backgroundColor: "var(--color-primary-light)",
          color: "var(--color-background)",
          borderRadius: "var(--radius-full)",
        }}
      >
        WHY FASHION & UNIFORM SUPPLIES
      </span>

      {/* Heading */}
      <h2
        className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl"
        style={{
          color: "var(--color-text)",
        }}
      >
        Built on Trust & Quality
      </h2>

      {/* Description */}
      <p
        className="mx-auto mt-3 max-w-xl text-sm leading-6 sm:text-base"
        style={{
          color: "var(--color-text-secondary)",
        }}
      >
         Providing clothing and uniform solutions for businesses and
        organizations.
      </p>

      {/* Decorative line */}
      <div
        className="mx-auto mt-4 h-1 w-9"
        style={{
          backgroundColor: "var(--color-primary)",
          borderRadius: "var(--radius-full)",
        }}
      />
    </div>
  );
}