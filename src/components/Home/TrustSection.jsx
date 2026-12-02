import TrustCard from "../Trust/TrustCard";
import TrustHeader from "../Trust/TrustHeader";
import { trustItems } from "../Trust/trustData";

export default function TrustSection() {
  return (
    <section
      className="
        w-full
        py-14
        sm:py-16
        lg:py-20
      "
      style={{
        backgroundColor: "var(--color-surface)",
      }}
    >
      <div
        className="
          mx-auto
          w-full
          max-w-7xl
          px-5
          sm:px-6
          lg:px-8
        "
      >
        {/* Section Header */}
        <TrustHeader />

        {/* Trust Cards */}
        <div
          className="
            mt-10
            grid
            grid-cols-1
            gap-4
            sm:grid-cols-2
            lg:mt-12
            lg:grid-cols-3
          "
        >
          {trustItems.map((item) => (
            <TrustCard
              key={item.id}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}