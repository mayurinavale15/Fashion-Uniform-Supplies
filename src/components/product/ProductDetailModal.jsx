import { useEffect } from "react";
import {
  X,
  Package,
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";
import { getImageUrl } from "../../utils/getImageUrl";

const ENQUIRE_NUMBER = "+91 9834867102";
const ENQUIRE_EMAIL = "mayurinavale15@gmail.com";

export default function ProductDetailModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappPhone = ENQUIRE_NUMBER.replace(/\D/g, "");

  const hasPrice =
    product.price !== undefined &&
    product.price !== null &&
    Number(product.price) > 0;

  const formattedPrice = hasPrice
    ? `₹${Number(product.price).toLocaleString("en-IN")}${
        product.unit ? ` / ${product.unit}` : ""
      }`
    : null;

  const detailsText =
    `Hello Fashion & Uniform Supplies Team,\r\n\r\n` +
    `I would like to enquire about the following product:\r\n\r\n` +
    `• Product: ${product.name}\r\n` +
    (formattedPrice ? `• Price: ${formattedPrice}\r\n` : "") +
    (product.brand ? `• Brand: ${product.brand}\r\n` : "") +
    (product.category?.name
      ? `• Category: ${product.category.name}\r\n`
      : "") +
    `\r\nPlease share further details regarding availability and ordering.`;

  /* WhatsApp */
  const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
    detailsText
  )}`;

  /* Email */
  const emailSubject = `Product Enquiry: ${product.name}`;

  const gmailComposeUrl =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&to=${encodeURIComponent(ENQUIRE_EMAIL)}` +
    `&su=${encodeURIComponent(emailSubject)}` +
    `&body=${encodeURIComponent(detailsText)}`;

  const mailtoUrl =
    `mailto:${ENQUIRE_EMAIL}` +
    `?subject=${encodeURIComponent(emailSubject)}` +
    `&body=${encodeURIComponent(detailsText)}`;

  const handleEmailClick = (event) => {
    event.preventDefault();

    const newWindow = window.open(
      gmailComposeUrl,
      "_blank",
      "noopener,noreferrer"
    );

    if (!newWindow) {
      window.location.href = mailtoUrl;
    }
  };

  const imageUrl = product.image ? getImageUrl(product.image) : null;

  return (
    <div
      className="
        fixed
        inset-0
        z-[100]
        flex
        items-center
        justify-center
        bg-black/60
        p-4
        backdrop-blur-sm
        sm:p-6
      "
      role="presentation"
      onMouseDown={onClose}
    >
      {/* Main Card: Whole card is now scrollable */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        aria-describedby="product-modal-description"
        className="
          relative
          flex
          max-h-[90vh]
          w-full
          max-w-lg
          flex-col
          overflow-y-auto
          overscroll-contain
          rounded-3xl
          bg-[var(--color-surface)]
          shadow-2xl
        "
        onMouseDown={(event) => event.stopPropagation()}
      >
        {/* Sticky Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="
            sticky
            top-4
            right-4
            z-30
            mr-4
            ml-auto
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-full
            bg-black/40
            text-white
            backdrop-blur-md
            transition-all
            duration-200
            hover:scale-105
            hover:bg-black/60
            focus:outline-none
            focus:ring-2
            focus:ring-white
            active:scale-95
          "
        >
          <X size={17} strokeWidth={2} />
        </button>

        {/* Product Image */}
        <div
          className="
            relative
            -mt-13
            flex
            h-64
            w-full
            shrink-0
            items-center
            justify-center
            overflow-hidden
            bg-[var(--color-product-image-light)]
            p-4
            sm:h-72
          "
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.name}
              className="h-full w-full object-contain"
              loading="eager"
              decoding="async"
            />
          ) : (
            <Package
              className="h-16 w-16 text-[var(--color-text-muted)]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          )}

          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-black/10
              via-transparent
              to-transparent
            "
          />
        </div>

        {/* Category Badge */}
        <div className="relative z-10 px-7">
          <span
            className="
              absolute
              -top-4
              left-7
              inline-flex
              max-w-[80%]
              items-center
              truncate
              rounded-full
              bg-[var(--color-primary-dark)]
              px-3.5
              py-1.5
              text-[10px]
              font-bold
              uppercase
              tracking-wide
              text-white
              shadow-md
            "
          >
            {product.category?.name || "Uncategorized"}
          </span>
        </div>

        {/* Content Section */}
        <div className="px-7 pt-8 pb-7">
          {/* Product Title */}
          <div>
            <h2
              id="product-modal-title"
              className="
                text-2xl
                font-bold
                leading-tight
                tracking-tight
                text-[var(--color-text)]
              "
            >
              {product.name}
            </h2>

            {hasPrice && (
              <div className="mt-2 flex items-baseline gap-1.5">
                <span
                  className="
                    text-xl
                    font-bold
                    text-[var(--color-primary-dark)]
                  "
                >
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </span>

                {product.unit && (
                  <span
                    className="
                      text-xs
                      font-medium
                      text-[var(--color-text-muted)]
                    "
                  >
                    / {product.unit}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div
              className="
                rounded-2xl
                border
                border-[var(--color-border-light)]
                bg-[var(--color-surface-muted)]
                px-4
                py-3.5
              "
            >
              <p
                className="
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.12em]
                  text-[var(--color-text-muted)]
                "
              >
                Brand
              </p>

              <p
                className="
                  mt-1
                  truncate
                  text-sm
                  font-semibold
                  text-[var(--color-text)]
                "
                title={product.brand || "Not specified"}
              >
                {product.brand || "Not specified"}
              </p>
            </div>

            <div
              className="
                rounded-2xl
                border
                border-[var(--color-border-light)]
                bg-[var(--color-surface-muted)]
                px-4
                py-3.5
              "
            >
              <p
                className="
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.12em]
                  text-[var(--color-text-muted)]
                "
              >
                Unit
              </p>

              <p
                className="
                  mt-1
                  truncate
                  text-sm
                  font-semibold
                  text-[var(--color-text)]
                "
                title={product.unit || "Not specified"}
              >
                {product.unit || "Not specified"}
              </p>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div className="mt-5">
              <p
                id="product-modal-description"
                className="
                  text-sm
                  leading-6
                  text-[var(--color-text-secondary)]
                "
              >
                {product.description}
              </p>
            </div>
          )}

          {/* Enquiry Section */}
          <div
            className="
              mt-6
              border-t
              border-[var(--color-border)]
              pt-5
            "
          >
            <div className="mb-3">
              <h3
                className="
                  text-sm
                  font-bold
                  text-[var(--color-text)]
                "
              >
                Quick Enquiry
              </h3>

              <p
                className="
                  mt-0.5
                  text-xs
                  text-[var(--color-text-muted)]
                "
              >
                Contact us for availability, pricing and ordering.
              </p>
            </div>

            {/* Contact Buttons */}
            <div className="grid grid-cols-2 gap-3">
              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${product.name} on WhatsApp`}
                className="
                  group
                  flex
                  min-h-11
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[var(--color-whatsapp)]
                  px-3
                  py-2.5
                  text-xs
                  font-semibold
                  text-white
                  shadow-sm
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:bg-[var(--color-whatsapp-hover)]
                  hover:shadow-md
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[var(--color-whatsapp)]
                  focus:ring-offset-2
                  active:translate-y-0
                  active:scale-[0.98]
                "
              >
                <MessageCircle
                  size={16}
                  strokeWidth={2}
                  className="transition-transform duration-200 group-hover:scale-105"
                />
                <span>WhatsApp</span>
              </a>

              {/* Email */}
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleEmailClick}
                aria-label={`Send an email enquiry about ${product.name}`}
                className="
                  group
                  flex
                  min-h-11
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[var(--color-email)]
                  px-3
                  py-2.5
                  text-xs
                  font-semibold
                  text-white
                  shadow-sm
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:bg-[var(--color-email-hover)]
                  hover:shadow-md
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[var(--color-email)]
                  focus:ring-offset-2
                  active:translate-y-0
                  active:scale-[0.98]
                "
              >
                <Mail
                  size={16}
                  strokeWidth={2}
                  className="transition-transform duration-200 group-hover:scale-105"
                />
                <span>Email</span>
              </a>
            </div>

            {/* Direct Call */}
            <div
              className="
                mt-4
                flex
                flex-col
                gap-1.5
                border-t
                border-[var(--color-border-light)]
                pt-4
                sm:flex-row
                sm:items-center
                sm:justify-between
              "
            >
              <span
                className="
                  text-xs
                  font-medium
                  text-[var(--color-text-muted)]
                "
              >
                Prefer to call?
              </span>

              <a
                href={`tel:${ENQUIRE_NUMBER.replace(/\s/g, "")}`}
                className="
                  inline-flex
                  items-center
                  gap-1.5
                  text-sm
                  font-bold
                  text-[var(--color-primary-dark)]
                  transition-colors
                  hover:text-[var(--color-primary)]
                  hover:underline
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[var(--color-primary)]
                  focus:ring-offset-2
                "
              >
                <Phone size={14} strokeWidth={2} />
                <span>{ENQUIRE_NUMBER}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}