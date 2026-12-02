import { useState } from "react";
import { createContactRequest } from "../../api/contactRequestApi";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // WhatsApp Configuration
  const WHATSAPP_PHONE = "919834867102";
  const WHATSAPP_DEFAULT_MSG = encodeURIComponent(
    "Hello Mayuri Navale, I would like to inquire about Fashion & Uniform Supplies."
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${WHATSAPP_DEFAULT_MSG}`;

  // Complete Validation Logic
  const validateField = (name, value) => {
    let msg = "";
    const trimmed = (value || "").trim();

    switch (name) {
      case "name":
        if (!trimmed) {
          msg = "Full name is required.";
        } else if (trimmed.length < 2) {
          msg = "Name must be at least 2 characters.";
        } else if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
          msg = "Name should contain only valid letters.";
        }
        break;

      case "email":
        if (!trimmed) {
          msg = "Email address is required.";
        } else if (
          !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed)
        ) {
          msg = "Please enter a valid email address.";
        }
        break;

      case "phone":
        if (!trimmed) {
          msg = "Phone number is required.";
        } else if (!/^[6-9]\d{9}$/.test(trimmed.replace(/[\s+-]/g, ""))) {
          // Validates 10-digit mobile number format
          msg = "Please enter a valid 10-digit phone number.";
        }
        break;

      case "subject":
        if (!trimmed) {
          msg = "Subject is required.";
        } else if (trimmed.length < 3) {
          msg = "Subject must be at least 3 characters.";
        }
        break;

      case "message":
        if (!trimmed) {
          msg = "Message is required.";
        } else if (trimmed.length < 10) {
          msg = "Message must be at least 10 characters long.";
        } else if (trimmed.length > 1000) {
          msg = "Message cannot exceed 1000 characters.";
        }
        break;

      default:
        break;
    }

    return msg;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Re-validate dynamically if the field already had an error
    if (fieldErrors[name]) {
      const liveError = validateField(name, value);
      setFieldErrors((prev) => ({
        ...prev,
        [name]: liveError,
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const errorMsg = validateField(name, value);
    setFieldErrors((prev) => ({
      ...prev,
      [name]: errorMsg,
    }));
  };

  const validateAll = () => {
    const errors = {};
    Object.keys(formData).forEach((key) => {
      const errorMsg = validateField(key, formData[key]);
      if (errorMsg) errors[key] = errorMsg;
    });
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateAll()) {
      return;
    }

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const data = await createContactRequest(formData);

      if (!data?.success && data?.status !== "success") {
        throw new Error(data?.message || "Something went wrong.");
      }

      setSuccess("Thank you! Your message has been sent successfully.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setFieldErrors({});
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to submit your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#F8FAFC] py-8 sm:py-10"
    >
      {/* Background Decorators */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
      <div className="pointer-events-none absolute -left-20 top-20 -z-10 h-64 w-64 rounded-full bg-[#FFD080]/20 blur-[80px]" />
      <div className="pointer-events-none absolute -right-20 bottom-16 -z-10 h-72 w-72 rounded-full bg-[#B24426]/10 blur-[90px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Badge & Title */}
        <div className="mx-auto mb-6 max-w-xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#1E140F] sm:text-3xl">
            Let’s Find the Right{" "}
            <span className="text-[#B24426]">Workwear Together</span>
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-[#655B56]">
            Have a question about our fashion and uniform products? Send your inquiry using the form below.
          </p>
        </div>

        {/* Main Card Container */}
        <div className="grid overflow-hidden rounded-2xl border border-[#E7DDD4]/60 bg-white shadow-[0_15px_35px_-10px_rgba(36,24,18,0.06)] lg:grid-cols-12">
          {/* Left Panel: Contact Info */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#9E351A] via-[#B85A20] to-[#C97818] p-6 text-white sm:p-7 lg:col-span-5 lg:p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border-[24px] border-white/10" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-60 w-60 rounded-full border-[32px] border-white/10" />

            <div className="relative z-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFE0A3]">
                Mayuri Navale
              </span>

              <h3 className="mt-1.5 text-lg font-bold tracking-tight text-white sm:text-xl">
                We're here to help you scale.
              </h3>

              <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                Looking for quality corporate uniforms, T-shirts, shirts, safety jackets, or aprons? Get in touch for product inquiries and bulk orders.
              </p>

              {/* Contact Link Items */}
              <div className="mt-5 space-y-2.5">
                {/* WhatsApp */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-md transition-all duration-200 hover:border-white/25 hover:bg-white/15"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white transition-transform group-hover:scale-105">
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-5.805 1.554zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium text-white/60">WhatsApp</p>
                    <p className="truncate text-xs font-semibold tracking-wide text-white">
                      Chat on WhatsApp
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:mayurinavale15@gmail.com"
                  className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-md transition-all duration-200 hover:border-white/25 hover:bg-white/15"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white transition-transform group-hover:scale-105">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium text-white/60">Email Support</p>
                    <p className="truncate text-xs font-semibold tracking-wide text-white">
                      mayurinavale15@gmail.com
                    </p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+919834867102"
                  className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-md transition-all duration-200 hover:border-white/25 hover:bg-white/15"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white transition-transform group-hover:scale-105">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 5a2 2 0 012-2h3.28a2 2 0 011.94 1.515l.7 2.8a2 2 0 01-.45 1.88L9.2 10.2a16 16 0 006.6 6.6l1.005-1.27a2 2 0 011.88-.45l2.8.7A2 2 0 0123 17.72V21a2 2 0 01-2 2C10.507 23 1 13.493 1 3a2 2 0 012-2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-white/60">
                      Phone Number
                    </p>
                    <p className="text-sm font-semibold tracking-wide text-white">
                      +91 98348 67102
                    </p>
                  </div>
                </a>

                {/* Our Business */}
                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-md">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-medium text-white/60">Our Business</p>
                    <p className="text-[11px] font-semibold leading-snug text-white">
                      Fashion & Uniform Supplies
                      <br />
                      Corporate Uniforms • T-Shirts • Shirts • Safety Jackets • Aprons
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Form */}
          <div className="p-6 sm:p-7 lg:col-span-7 lg:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <InputField
                  label="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={fieldErrors.name}
                  placeholder="Enter your name"
                  required
                />

                <InputField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={fieldErrors.email}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <InputField
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={fieldErrors.phone}
                  placeholder="+91 98348 67102"
                />

                <InputField
                  label="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={fieldErrors.subject}
                  placeholder="e.g. Corporate Uniform Order"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#3D312A]">
                  Your Message <span className="text-[#B24426]">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows="3"
                  maxLength={1000}
                  placeholder="Tell us which products you need (min 10 characters)..."
                  className={`w-full rounded-lg border bg-[#FDFBF9] px-3.5 py-2 text-xs text-[#211711] transition-all placeholder:text-[#9C948E] focus:bg-white focus:outline-none ${
                    fieldErrors.message
                      ? "border-red-500 ring-2 ring-red-500/10 focus:border-red-500 focus:ring-2 focus:ring-red-500/10"
                      : "border-[#E7DDD4] hover:border-[#D1C2B5] focus:border-[#B24426] focus:ring-2 focus:ring-[#B24426]/10"
                  }`}
                />
                {fieldErrors.message && (
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-red-600">
                    <svg
                      className="h-3 w-3 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Status Messages */}
              {success && (
                <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
                  <svg
                    className="h-4 w-4 shrink-0 text-emerald-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {success}
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800">
                  <svg
                    className="h-4 w-4 shrink-0 text-red-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  {error}
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#B24426] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#8F331B] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <svg
                      className="h-3.5 w-3.5 animate-spin text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      />
                    </svg>
                    <span>Sending your inquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <svg
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="relative my-2 flex items-center justify-center">
                <div className="w-full border-t border-[#E7DDD4]" />
                <span className="bg-white px-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#9C948E]">
                  Or
                </span>
                <div className="w-full border-t border-[#E7DDD4]" />
              </div>

              {/* Theme-Matched WhatsApp Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-center gap-2 rounded-lg border border-[#E7DDD4] bg-[#FDFBF9] px-5 py-2.5 text-xs font-semibold text-[#1E140F] transition-all duration-200 hover:border-[#B24426] hover:bg-[#FAF6F3] active:scale-[0.99]"
              >
                <svg
                  className="h-4 w-4 fill-[#B24426] transition-transform duration-200 group-hover:scale-110"
                  viewBox="0 0 24 24"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-5.805 1.554zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>Chat Directly on WhatsApp</span>
              </a>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  required = false,
}) {
  return (
    <div>
      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#3D312A]">
        {label} {required && <span className="text-[#B24426]">*</span>}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        className={`w-full rounded-lg border bg-[#FDFBF9] px-3.5 py-2 text-xs text-[#211711] transition-all placeholder:text-[#9C948E] focus:bg-white focus:outline-none ${
          error
            ? "border-red-500 ring-2 ring-red-500/10 focus:border-red-500 focus:ring-2 focus:ring-red-500/10"
            : "border-[#E7DDD4] hover:border-[#D1C2B5] focus:border-[#B24426] focus:ring-2 focus:ring-[#B24426]/10"
        }`}
      />

      {error && (
        <p className="mt-1 flex items-center gap-1 text-[11px] text-red-600">
          <svg
            className="h-3 w-3 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}