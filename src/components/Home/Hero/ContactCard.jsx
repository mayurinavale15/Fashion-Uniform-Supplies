import { Phone } from "lucide-react";

export default function ContactCard() {
  return (
    <div
      className="absolute bottom-[13%] right-[6%] z-10 hidden w-56 rounded-2xl bg-[var(--color-surface)] px-5 py-4 shadow-xl md:block lg:right-[7%] xl:right-[9%]"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
        Contact Us
      </p>
      <a
        href="tel:+919834867102"
        className="mt-1 flex items-center gap-2 text-[15px] font-bold text-[var(--color-text)]"
      >
        <Phone className="h-4 w-4 flex-none text-[var(--color-primary)]" />
        +91 9834867102
      </a>
    </div>
  );
}