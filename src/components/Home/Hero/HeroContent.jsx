import { ArrowRight, MessageCircle } from "lucide-react";

export default function HeroContent() {
  return (
    <div>
      <h1 className="text-[2.6rem] font-extrabold leading-[1.08] text-[var(--color-text-light)] sm:text-5xl lg:text-[3.4rem]">
        Fashion & Uniforms.
        <br />
        <span className="text-[var(--color-accent-light)]">
          Quality You Can Trust.
        </span>
      </h1>

      <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--color-text-light)]/80">
        Your destination for Corporate Uniforms, T-Shirts, Shirts,
        Safety Jackets and Aprons. We focus on quality clothing
        and uniform solutions for businesses and organizations.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="/products"
          className="
            group inline-flex items-center gap-2 rounded-full
            bg-[var(--color-surface)] px-6 py-3
            text-sm font-semibold text-[var(--color-primary-dark)]
            shadow-sm transition-all duration-200
            hover:bg-[var(--color-accent-light)]
            hover:shadow-lg hover:-translate-y-0.5
            active:scale-95
          "
        >
          Explore Products
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </a>

        <a
          href="#contact"
          className="
    inline-flex items-center gap-2 rounded-full
    border border-[var(--color-text-light)]/50 px-6 py-3
    text-sm font-semibold text-white
    transition-all duration-200
    hover:bg-[var(--color-text-light)]/10
    hover:border-[var(--color-text-light)]
    hover:-translate-y-0.5
    active:scale-95
  "
        >
          <MessageCircle className="h-4 w-4 text-white" />
          <span className="text-white">Contact Us</span>
        </a>
      </div>
    </div>
  );
}
