import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../../features/auth/authSlice";
import logo from "../../assets/logo.png"
export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading: reduxLoading, error } = useSelector((state) => state.auth);

  // Local state to instantly block double-clicks
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [validationError, setValidationError] = useState("");

  // True if either local action or redux network call is active
  const isLoading = isSubmitting || reduxLoading;

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (validationError) setValidationError("");

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // 1. Guard check: Drop extra clicks immediately
    if (isLoading) return;

    setValidationError("");

    const trimmedEmail = formData.email.trim();

    if (!trimmedEmail || !formData.password) {
      setValidationError("Please fill in all required fields.");
      return;
    }

    try {
      // 2. Lock button synchronously
      setIsSubmitting(true);

      const result = await dispatch(
        loginUser({
          email: trimmedEmail,
          password: formData.password,
        }),
      );

      if (loginUser.fulfilled.match(result)) {
        navigate("/admin/dashboard", { replace: true });
      }
    } finally {
      // 3. Unlock button if dispatch finishes or fails
      setIsSubmitting(false);
    }
  };

  const displayError = validationError || error;

  return (
    <main
      className="min-h-screen w-full"
      style={{ backgroundColor: "var(--color-surface-muted)" }}
    >
      <div className="grid min-h-screen lg:grid-cols-[minmax(280px,28%)_1fr]">
        {/* Left branding section */}
        <section
          className="relative hidden flex-col justify-between p-12 lg:flex"
          style={{
            background:
              "linear-gradient(180deg, var(--color-primary-dark), var(--color-hero-middle))",
            color: "var(--color-text-light)",
          }}
        >
          <div>
            <div className="flex h-14 w-14 items-center justify-center">
              <img
                src={logo}
                alt="Fashion & Uniform Supplies logo"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="mt-2">
              <h1 className="text-3xl font-bold tracking-tight">
                Fashion & Uniform Supplies
              </h1>
              <p
                className="mt-1 text-sm font-light"
                style={{ color: "rgba(255, 255, 255, 0.75)" }}
              >
                Admin Management Portal
              </p>
            </div>
          </div>

          <div>
            <p
              className="mt-1 text-xs"
              style={{ color: "rgba(255, 255, 255, 0.75)" }}
            >
             +91 98348 67102
            </p>
          </div>
        </section>

        {/* Right login section */}
        <section
          className="flex min-h-screen items-center justify-center px-6 py-12"
          style={{ backgroundColor: "var(--color-surface-muted)" }}
        >
          <div className="w-full max-w-sm">
            <div className="mb-8">
              <h1
                className="text-3xl font-extrabold tracking-tight"
                style={{ color: "var(--color-text)" }}
              >
                Admin Login
              </h1>
              <p
                className="mt-1 text-sm"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Sign in to manage your store
              </p>
            </div>

            {displayError && (
              <div
                role="alert"
                aria-live="polite"
                className="mb-5 flex items-center gap-2.5 rounded-lg border px-4 py-3 text-sm"
                style={{
                  borderColor: "var(--color-danger)",
                  color: "var(--color-danger)",
                  backgroundColor: "var(--color-surface)",
                }}
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{displayError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold tracking-wider"
                  style={{ color: "var(--color-primary-dark)" }}
                >
                  EMAIL ADDRESS
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="mayurinavale15@gmail.com"
                  autoComplete="email"
                  required
                  disabled={isLoading}
                  className="h-11 w-full border px-3.5 text-sm outline-none transition duration-150 focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60"
                  style={{
                    borderRadius: "var(--radius-lg)",
                    borderColor: "var(--color-border)",
                    backgroundColor: "var(--color-surface)",
                    color: "var(--color-text)",
                  }}
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-xs font-semibold tracking-wider"
                  style={{ color: "var(--color-primary-dark)" }}
                >
                  PASSWORD
                </label>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    required
                    disabled={isLoading}
                    className="h-11 w-full border pl-3.5 pr-14 text-sm outline-none transition duration-150 focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60"
                    style={{
                      borderRadius: "var(--radius-lg)",
                      borderColor: "var(--color-border)",
                      backgroundColor: "var(--color-surface)",
                      color: "var(--color-text)",
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    disabled={isLoading}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium transition-opacity hover:opacity-80 disabled:pointer-events-none disabled:opacity-40"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Forgot password link */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => navigate("/admin/forgot-password")}
                  disabled={isLoading}
                  className="text-xs font-medium transition-opacity hover:opacity-75 disabled:pointer-events-none disabled:opacity-50"
                  style={{ color: "var(--color-primary)" }}
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                aria-busy={isLoading}
                className="mt-2 flex h-11 w-full items-center justify-center gap-2.5 text-sm font-semibold transition duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-60"
                style={{
                  borderRadius: "var(--radius-lg)",
                  backgroundColor: "var(--color-primary-dark)",
                  color: "var(--color-text-light)",
                }}
              >
                {isLoading ? (
                  <>
                    <svg
                      className="h-4 w-4 animate-spin text-current"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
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
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    <span>Signing in...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => navigate("/")}
                disabled={isLoading}
                className="text-xs font-medium transition-opacity hover:opacity-75 disabled:pointer-events-none disabled:opacity-50"
                style={{ color: "var(--color-text-secondary)" }}
              >
                ← Back to Store
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
