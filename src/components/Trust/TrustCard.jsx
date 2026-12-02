export default function TrustCard({
  icon: Icon,
  title,
  description,
}) {
  return (
    <article
      className="
        group
        rounded-xl
        border
        p-5
        transition-all
        duration-300
        hover:-translate-y-1
      "
      style={{
        backgroundColor: "var(--color-surface-muted)",
        borderColor: "var(--color-border)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      {/* Icon */}
      <div
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          transition-transform
          duration-300
          group-hover:scale-105
        "
        style={{
          backgroundColor: "var(--color-accent-light)",
          color: "var(--color-primary-dark)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <Icon
          size={18}
          strokeWidth={1.8}
        />
      </div>

      {/* Title */}
      <h3
        className="
          mt-4
          text-sm
          font-bold
          leading-tight
        "
        style={{
          color: "var(--color-text)",
        }}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        className="
          mt-2
          text-xs
          leading-5
        "
        style={{
          color: "var(--color-text-secondary)",
        }}
      >
        {description}
      </p>
    </article>
  );
}