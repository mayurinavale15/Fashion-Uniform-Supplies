// import {
//   CheckCircle2,
//   Globe2,
//   Layers,
//   Phone,
//   Ship,
//   Warehouse,
// } from "lucide-react";
import {
  CheckCircle2,
  Globe2,
  Layers,
  Phone,
  Shirt,
  HardHat,
} from "lucide-react";

import AboutSection from "../../components/Home/AboutSection";

export default function AboutPage() {
  // const businessAreas = [
  //   {
  //     icon: Ship,
  //     title: "Merchant Export",
  //     description:
  //       "We operate as a merchant exporter, helping businesses source and procure a range of industrial and commercial products globally.",
  //   },
  //   {
  //     icon: Warehouse,
  //     title: "Wholesale Distribution",
  //     description:
  //       "We supply products in wholesale quantities to businesses and customers looking for a dependable supply partner.",
  //   },
  //   {
  //     icon: Layers,
  //     title: "Multi-Category Supply",
  //     description:
  //       "Our product range covers multiple categories, making it easier to source different requirements from one supplier.",
  //   },
  // ];
const businessAreas = [
  {
    icon: Shirt,
    title: "Corporate Uniforms & Shirts",
    description:
      "Explore clothing options for corporate uniforms, shirts and business requirements.",
  },
  {
    icon: Layers,
    title: "T-Shirts & Aprons",
    description:
      "We offer T-Shirts and Aprons for different business and organizational needs.",
  },
  {
    icon: HardHat,
    title: "Safety Jackets",
    description:
      "Explore safety jacket options for workplace and organizational requirements.",
  },
];

  // const heroStats = [
  //   { label: "Established", value: "2020", sub: "Reliable Experience" },
  //   { label: "Supply Reach", value: "Pan-India & Global", sub: "Seamless Logistics" },
  //   { label: "Product Sourcing", value: "Multi-Category", sub: "Verified Partners" },
  // ];

  const heroStats = [
  { label: "Business", value: "Fashion & Uniforms", sub: "Our Focus" },
  { label: "Product Range", value: "5 Categories", sub: "Clothing Solutions" },
  { label: "Location", value: "Pune, Maharashtra", sub: "India" },
];

  return (
    <main className="w-full bg-[var(--color-background)] text-[var(--color-text)]">
      {/* Hero Section */}
      <section
        className="
          relative
          overflow-hidden
          bg-gradient-to-br
          from-[var(--color-hero-start)]
          via-[var(--color-hero-middle)]
          to-[var(--color-hero-end)]
          py-16
          sm:py-20
          lg:py-24
        "
      >
        {/* Decorative ambient glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-1/4 h-80 w-80 rounded-full bg-[var(--color-accent)]/20 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <span
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  bg-[var(--color-primary-dark)]/40
                  border
                  border-white/20
                  px-4
                  py-1.5
                  text-xs
                  font-bold
                  tracking-[0.18em]
                  text-[var(--color-text-light)]
                  backdrop-blur-sm
                "
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
                ABOUT FASHION & UNIFORM SUPPLIES
              </span>

              <h1
                className="
                  mt-6
                  text-4xl
                  font-extrabold
                  leading-tight
                  tracking-tight
                  text-[var(--color-text-light)]
                  sm:text-5xl
                  lg:text-6xl
                "
              >
                A dependable partner{" "}
                <span className="text-[var(--color-accent)]">
                  for quality supply.
                </span>
              </h1>

              <p
                className="
                  mt-6
                  max-w-2xl
                  text-base
                  leading-7
                  text-[var(--color-text-light)]
                  opacity-90
                  sm:text-lg
                "
              >
               Fashion & Uniform Supplies, owned by Mayuri Navale, offers
Corporate Uniforms, T-Shirts, Shirts, Safety Jackets and
Aprons for businesses and organizations. We focus on
understanding customer requirements and providing suitable
clothing and uniform options.
              </p>

              {/* Trust checklist */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-white/90 sm:text-sm">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-[var(--color-accent)]" /> Reliable Clothing Options
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-[var(--color-accent)]" /> Multiple Product Categories
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-[var(--color-accent)]" /> Customer Support
                </span>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
                <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <h2 className="text-lg font-bold text-white">  Our Product Range</h2>
                    <p className="text-xs text-white/70"> Clothing and uniform solutions</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-[var(--color-accent)]">
                    <Globe2 size={22} />
                  </div>
                </div>

                <div className="space-y-3.5">
                  {heroStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/15 px-4 py-3.5 transition-colors hover:bg-black/25"
                    >
                      <div>
                        <div className="text-xs font-medium text-white/70">{stat.label}</div>
                        <div className="text-base font-bold text-white">{stat.value}</div>
                      </div>
                      <span className="rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white/90">
                        {stat.sub}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Component Section */}
      <section id="our-story">
        <AboutSection />
      </section>

      {/* What We Do */}
      <section className="w-full bg-[var(--color-surface)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span
              className="
                inline-flex
                rounded-full
                bg-[var(--color-primary)]
                px-3.5
                py-1
                text-[11px]
                font-bold
                tracking-[0.14em]
                text-white
              "
            >
              WHAT WE DO
            </span>

            <h2
              className="
                mt-4
                text-3xl
                font-extrabold
                tracking-tight
                text-[var(--color-text)]
                sm:text-4xl
              "
            >
              From sourcing to supply,{" "}
              <span className="text-[var(--color-primary)]">
                we keep it simple.
              </span>
            </h2>

            <p
              className="
                mt-4
                text-sm
                leading-7
                text-[var(--color-text-secondary)]
                sm:text-base
              "
            >
             We offer clothing and uniform products for businesses and
organizations, including Corporate Uniforms, T-Shirts,
Shirts, Safety Jackets and Aprons.
            </p>
          </div>

          {/* Cards matching TrustCard styling */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {businessAreas.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="
                    group
                    rounded-[var(--radius-lg)]
                    border
                    border-[var(--color-border)]
                    bg-[var(--color-surface-muted)]
                    p-6
                    shadow-[var(--shadow-sm)]
                    transition-all
                    duration-300
                    hover:-translate-y-1
                  "
                >
                  {/* Icon Box: Accent background + Primary Dark icon color */}
                  <div
                    className="
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-[var(--radius-md)]
                      bg-[var(--color-accent-light)]
                      text-[var(--color-primary-dark)]
                      transition-transform
                      duration-300
                      group-hover:scale-105
                    "
                  >
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  <h3
                    className="
                      mt-5
                      text-base
                      font-bold
                      leading-tight
                      text-[var(--color-text)]
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-2.5
                      text-xs
                      leading-6
                      text-[var(--color-text-secondary)]
                    "
                  >
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="contact"
        className="
          w-full
          bg-[var(--color-primary-dark)]
          py-14
          sm:py-16
        "
      >
        <div
          className="
            mx-auto
            flex
            w-full
            max-w-7xl
            flex-col
            gap-6
            px-5
            sm:px-6
            lg:flex-row
            lg:items-center
            lg:justify-between
            lg:px-8
          "
        >
          <div>
            <p
              className="
                text-xs
                font-bold
                tracking-[0.16em]
                text-[var(--color-accent)]
              "
            >
              LET'S WORK TOGETHER
            </p>

            <h2
              className="
                mt-2
                text-2xl
                font-extrabold
                text-[var(--color-text-light)]
                sm:text-3xl
              "
            >
              Looking for clothing and uniform solutions?
            </h2>

            <p
              className="
                mt-2
                max-w-2xl
                text-sm
                leading-6
                text-[var(--color-text-light)]
                opacity-85
              "
            >
              Get in touch with Fashion & Uniform Supplies to discuss
your product requirements and enquiries.
            </p>
          </div>

          <a
            href="tel:+919834867102"
            className="
              inline-flex
              shrink-0
              items-center
              justify-center
              gap-2.5
              rounded-full
              bg-[var(--color-surface)]
              px-7
              py-3.5
              text-sm
              font-bold
              text-[var(--color-primary-dark)]
              shadow-lg
              transition-all
              duration-200
              hover:-translate-y-0.5
              hover:bg-[var(--color-accent-light)]
            "
          >
            <Phone size={18} className="text-[var(--color-primary)]" />
           Call +91 98348 67102
          </a>
        </div>
      </section>
    </main>
  );
}