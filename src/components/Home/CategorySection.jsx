import CategoryHeader from "../Category/CategoryHeader";
import CategoryGrid from "../Category/CategoryGrid";

export default function CategorySection() {
  return (
    <section
      id="categories"
      className="
        bg-[var(--color-surface)]
        py-16
      "
    >
      <div className="mx-auto max-w-6xl px-6">
        <CategoryHeader />
        <CategoryGrid />
      </div>
    </section>
  );
}