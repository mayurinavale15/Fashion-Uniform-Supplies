export default function CategoryHeader() {
  return (
    <div className="mb-9 text-center">
      <span className="inline-block rounded-full bg-[var(--color-surface-muted)] px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-primary)]">
        What We Offer
      </span>

      <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--color-text)] md:text-4xl">
        Our Product Categories
      </h2>

      <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--color-text-muted)] md:text-base">
        Everything your business needs, sourced and delivered with care.
      </p>

      <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-[var(--color-primary)]" />
    </div>
  );
}