import HeroSection from "../../components/Home/HeroSection";
import CategoryPreview from "../../components/Home/CategorySection";
import Products from "../../components/Home/Products";
import TrustSection from "../../components/Home/TrustSection";
import AboutSection from "../../components/Home/AboutSection";
import OrderCTA from "../../components/common/OrderCTA";
import ContactSection from "../../components/Home/ContactSection";

export default function Home() {
  const WHATSAPP_PHONE = "919834867102";
  const WHATSAPP_DEFAULT_MSG = encodeURIComponent(
  "Hello Fashion & Uniform Supplies, I would like to inquire about your products.",
);
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${WHATSAPP_DEFAULT_MSG}`;

  return (
    <main className="relative">
      <HeroSection />
      <CategoryPreview />
      <Products />
      <TrustSection />
      <AboutSection />
      <ContactSection />
      <OrderCTA />
      {/* Brand-Themed Floating WhatsApp Button */}
      <aside
        aria-label="WhatsApp quick chat"
        className="fixed bottom-7 right-7 z-50 flex items-center"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          // aria-label="Chat with Plus Enterprises on WhatsApp"
          aria-label="Chat with Fashion & Uniform Supplies on WhatsApp"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#9E351A] via-[#B24426] to-[#C97818] text-white shadow-[0_10px_25px_-5px_rgba(178,68,38,0.45)] ring-2 ring-white/20 transition-all duration-300 hover:scale-110 hover:shadow-[0_15px_30px_-5px_rgba(178,68,38,0.6)] active:scale-95"
        >
          {/* Subtle Ambient Pulse Ring */}
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#B24426]/30 duration-1000" />

          {/* WhatsApp SVG Icon */}
          <svg
            className="h-6 w-6 fill-white transition-transform duration-200 group-hover:scale-105"
            viewBox="0 0 24 24"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-5.805 1.554zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>

          {/* Hover Tooltip Matching Theme */}
          <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-xl border border-[#E7DDD4] bg-[#1E140F] px-3.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 sm:inline-block">
            Chat on WhatsApp
          </span>
        </a>
      </aside>
    </main>
  );
}
