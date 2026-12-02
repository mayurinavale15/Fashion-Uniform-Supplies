export default function HeroStats({ categoryCount = 0, productCount = 0 }) {
  const stats = [
    {
      value: `${categoryCount}+`,
      label: "Product Categories",
    },
    {
      value: `${productCount}+`,
      label: "Products Listed",
    },
    {
      value: "100%",
      label: "Quality Focus",
    },
  ];

  return (
    <div className="mt-10 border-t border-[var(--color-text-light)]/15 pt-6">
      <div className="flex flex-wrap gap-x-10 gap-y-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-3xl font-extrabold text-[var(--color-accent-light)]">
              {stat.value}
            </p>

            <p className="mt-1 text-xs text-[var(--color-text-light)]/70">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
