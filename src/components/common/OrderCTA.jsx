import { Mail, Phone } from "lucide-react";

export default function OrderCTA() {
  return (
    <section
      className="w-full"
      aria-label="Order contact section"
      style={{
        background:
          "linear-gradient(110deg, var(--color-hero-start), var(--color-hero-middle), var(--color-hero-end))",
      }}
    >
      <div
        className="
          flex
          w-full
          flex-col
          items-center
          justify-center
          px-6
          py-12
          text-center
          sm:px-8
          sm:py-14
          lg:px-10
          lg:py-16
        "
      >
        {/* Phone Icon */}
        <div className="mb-4">
          <Phone
            size={22}
            strokeWidth={2}
            style={{
              color: "var(--color-info)",
            }}
          />
        </div>

        {/* Heading */}
        <h2
          className="
            mb-3
            text-2xl
            font-bold
            sm:text-3xl
          "
          style={{
            color: "var(--color-text-light)",
          }}
        >
          Ready to Place an Order?
        </h2>

        {/* Description */}
        <p
          className="
            mb-6
            max-w-2xl
            text-sm
            leading-6
            sm:text-base
          "
          style={{
            color: "rgba(255, 255, 255, 0.75)",
          }}
        >
          Get in touch with us directly. We&apos;re here to help you find the
          right products at the right price.
        </p>

        {/* Action Buttons */}
        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            gap-3
            sm:flex-row
          "
        >
          {/* Phone Button */}
          <a
           href="tel:+919834867102"
            className="
              inline-flex
              min-w-[190px]
              items-center
              justify-center
              gap-2
              px-6
              py-3
              text-sm
              font-semibold
              transition-all
              duration-200
              hover:-translate-y-0.5
            "
            style={{
              backgroundColor: "var(--color-surface)",
              color: "var(--color-primary-dark)",
              borderRadius: "var(--radius-full)",
            }}
          >
            <Phone size={15} strokeWidth={2} />

            <span>+91 9834867102</span>
          </a>

          {/* Email Button - Scroll to Contact Section */}
          <a
            href="#contact"
            className="
              inline-flex
              min-w-[140px]
              items-center
              justify-center
              gap-2
              border
              px-6
              py-3
              text-sm
              font-medium
              transition-all
              duration-200
              hover:-translate-y-0.5
            "
            style={{
              color: "var(--color-text-light)",
              borderColor: "rgba(255, 255, 255, 0.45)",
              borderRadius: "var(--radius-full)",
            }}
          >
            <Mail size={15} strokeWidth={2} />

            <span>Email Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}