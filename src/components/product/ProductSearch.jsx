import { Search } from "lucide-react";

export default function ProductSearch({ value, onChange }) {
  return (
    <div className="relative w-full md:w-[250px]">
      <Search
        size={16}
        strokeWidth={1.8}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products..."
        className="h-10 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] pl-9 pr-4 text-xs text-[var(--color-text)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10"
      />
    </div>
  );
}