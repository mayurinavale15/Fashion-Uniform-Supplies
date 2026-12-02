import { Mail, MapPin, Phone } from "lucide-react";
import logo from "../../assets/logo.png";

export default function AboutCard() {
  return (
    <div
      className="flex w-full flex-col justify-between rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-lg)] sm:p-8"
      style={{
        background:
          "linear-gradient(135deg, var(--color-primary-dark), var(--color-primary))",
      }}
    >
      <div>
        {/* Company Logo */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-full)] bg-[var(--color-surface)] p-2">
          <img
            src={logo}
            alt="Fashion & Uniform Supplies"
            className="h-full w-full object-contain"
          />
        </div>

        {/* Company */}
        <div className="mt-5">
          <h3 className="text-2xl font-extrabold text-[var(--color-text-light)]">
            Fashion & Uniform Supplies
          </h3>
          <p className="mt-1 text-xs text-white/70">
            Owner: Mayuri Navale
          </p>
        </div>

        {/* Address */}
        <div className="mt-6 rounded-[var(--radius-lg)] bg-white/10 p-4">
          <div className="flex items-start gap-3">
            <MapPin
              size={18}
              className="mt-0.5 shrink-0 text-[var(--color-accent)]"
            />
            <div>
              <p className="text-[10px] font-semibold tracking-wider text-white/70">
                BUSINESS ADDRESS
              </p>
              <p className="mt-1 text-xs leading-5 text-[var(--color-text-light)]">
                Near Dhere Company, Fursungi,
                Hadapsar, Pune, Maharashtra, INDIA.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {/* Phone */}
        <a
          href="tel:+919834867102"
          className="flex items-start gap-3 rounded-[var(--radius-lg)] bg-white/10 p-4 transition-colors hover:bg-white/15"
        >
          <Phone
            size={18}
            className="mt-0.5 shrink-0 text-[var(--color-accent)]"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold tracking-wider text-white/70">
              PHONE
            </p>
            <p className="mt-1 truncate text-xs font-semibold text-[var(--color-text-light)]">
              +91 9834867102
            </p>
          </div>
        </a>

        {/* Email */}
        <a
          href="mailto:mayurinavale15@gmail.com"
          className="flex items-start gap-3 rounded-[var(--radius-lg)] bg-white/10 p-4 transition-colors hover:bg-white/15"
        >
          <Mail
            size={18}
            className="mt-0.5 shrink-0 text-[var(--color-accent)]"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold tracking-wider text-white/70">
              EMAIL
            </p>
            <p className="mt-1 truncate text-xs font-semibold text-[var(--color-text-light)]">
              mayurinavale15@gmail.com
            </p>
          </div>
        </a>
      </div>
    </div>
  );
}