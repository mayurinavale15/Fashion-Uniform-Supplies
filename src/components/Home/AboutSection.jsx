import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import AboutContent from "../About/AboutContent";
import AboutCard from "../About/AboutCard";

export default function AboutSection() {
  const phoneNumber = "+919834867102";
  const whatsappNumber = "919834867102";

  return (
    <section className="relative w-full bg-[var(--color-surface-muted)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left Column */}
          <div className="flex w-full flex-col justify-between">
            <AboutContent />
          </div>

          {/* Right Column */}
          <div className="flex w-full flex-col justify-between gap-4">
            <AboutCard />

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${phoneNumber}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-lg)] bg-[var(--color-primary)] px-4 text-sm font-bold text-white transition-all hover:bg-[var(--color-primary-dark)] hover:shadow-md"
              >
                <Phone size={16} strokeWidth={2} />
                Call Us
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Plus Enterprises on WhatsApp"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-lg)] border border-[var(--color-primary)] bg-transparent px-4 text-sm font-bold text-[var(--color-primary)] transition-all hover:bg-[var(--color-primary)] hover:text-white hover:shadow-md"
              >
                <FaWhatsapp size={17} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}