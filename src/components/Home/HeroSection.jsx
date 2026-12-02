import { useEffect, useState } from "react";

import HeroContent from "./Hero/HeroContent";
import CategoryPreview from "./Hero/CategoryPreview";
import HeroStats from "./Hero/HeroStats";

import { getPublicProducts } from "../../api/productApi";
import { getPublicCategories } from "../../api/categoryApi";

const roundToFive = (count) => {
  if (!count || count <= 0) return 0;

  return Math.floor(count / 5) * 5;
};

export default function HeroSection() {
  const [categoryCount, setCategoryCount] = useState(0);
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    const fetchHeroStats = async () => {
      try {
        const [categories, products] = await Promise.all([
          getPublicCategories(),
          getPublicProducts({
            page: 1,
            limit: 1,
          }),
        ]);

        const categoryCount = categories?.length || 0;
        const productCount = products?.total || 0;

        setCategoryCount(roundToFive(categoryCount));
        setProductCount(roundToFive(productCount));
      } catch (error) {
        console.error("Failed to fetch hero stats:", error);
      }
    };

    fetchHeroStats();
  }, []);

  return (
    <section
      id="home"
      className="
        relative
        w-full
        overflow-hidden
        bg-gradient-to-r
        from-[var(--color-hero-start)]
        via-[var(--color-hero-middle)]
        to-[var(--color-hero-end)]
      "
    >
      <div
        className="
          relative z-10 mx-auto w-full max-w-[1272px]
          px-6 pb-28 pt-14
          sm:px-8 sm:pb-32 sm:pt-16
          lg:px-10 lg:pb-36 lg:pt-16
        "
      >
        <div
          className="
            grid items-center gap-10
            lg:grid-cols-[1.15fr_0.85fr] lg:gap-14
          "
        >
          <div>
            <HeroContent />

            <HeroStats
              categoryCount={categoryCount}
              productCount={productCount}
            />
          </div>

          <div className="flex justify-center lg:justify-end">
            <CategoryPreview />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 leading-[0]">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="block h-8 w-full lg:h-10"
          aria-hidden="true"
        >
          <path
            d="M0,45 C380,75 860,10 1440,35 L1440,80 L0,80 Z"
            fill="var(--color-surface)"
          />
        </svg>
      </div>
    </section>
  );
}
