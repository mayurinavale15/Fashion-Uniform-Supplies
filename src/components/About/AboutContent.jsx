export default function AboutContent() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        {/* Eyebrow */}
        <span className="inline-flex items-center rounded-[var(--radius-full)] bg-[var(--color-primary-light)] px-3 py-1 text-[11px] font-bold tracking-widest text-[var(--color-background)]">
          ABOUT US
        </span>

        {/* Heading */}
        <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
          Powered by Trust.
          <br />
          <span className="text-[var(--color-primary)]">
            Driven by Quality.
          </span>
        </h2>

        {/* Description */}
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
          {/* <p>
            Established in{" "}
            <strong className="text-[var(--color-text)]">2020</strong>, Plus
            Enterprises is a merchant exporter and wholesale distributor of
            various industrial products.
          </p> */}

          <p>
            <strong className="text-[var(--color-text)]">
              Fashion & Uniform Supplies
            </strong>{" "}
            provides clothing and uniform solutions for businesses and
            organizations, including Corporate Uniforms, T-Shirts, Shirts,
            Safety Jackets and Aprons.
          </p>

          <p>
            Based in Fursungi, Hadapsar, Pune, Maharashtra, we offer Corporate
            Uniforms, T-Shirts, Shirts, Safety Jackets and Aprons.
          </p>

          <p>
            Our approach is simple — understand customer requirements and
            provide suitable clothing and uniform options. We aim to build
            lasting business relationships through quality, transparency, and
            customer support.
          </p>
        </div>
      </div>
    </div>
  );
}
