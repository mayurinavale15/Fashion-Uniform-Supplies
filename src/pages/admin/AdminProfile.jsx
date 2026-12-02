import { useState, useId, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  changePassword,
  clearAuthError,
  getProfile,
} from "../../../features/auth/authSlice";

const Icons = {
  User: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  Mail: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  ShieldCheck: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  Calendar: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Key: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
    </svg>
  ),
  Lock: () => (
    <svg className="h-3 w-3 inline ml-1 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  Eye: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ),
  EyeOff: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
    </svg>
  ),
  AlertCircle: () => (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  CheckCircle: () => (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Spinner: () => (
    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  ),
};

export default function AdminProfile() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, loading, error, message } = useSelector((state) => state.auth);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPass, setShowPass] = useState({ current: false, new: false, confirm: false });
  const [localError, setLocalError] = useState("");

  const currentPassId = useId();
  const newPassId = useId();
  const confirmPassId = useId();

  // Fetch fresh user profile on initial mount
  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  // Clean up error state on component unmount
  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "AD";

  const formatDate = (isoString) => {
    if (!isoString) return "—";
    return new Date(isoString).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (localError) setLocalError("");
  };

  const calculatePasswordStrength = (pass) => {
    let score = 0;
    if (pass.length >= 6) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const passStrength = calculatePasswordStrength(formData.newPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    dispatch(clearAuthError());

    if (formData.newPassword.length < 6) {
      setLocalError("New password must be at least 6 characters.");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setLocalError("New passwords do not match.");
      return;
    }

    const result = await dispatch(
      changePassword({
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      })
    );

    if (changePassword.fulfilled.match(result)) {
      setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setShowForm(false);
      setTimeout(() => navigate("/admin/login"), 2000);
    }
  };

  return (
    <div className="w-full space-y-6 pb-12">
      {/* 1. Full-Width Header Card */}
      <div
        className="w-full rounded-2xl border p-6 sm:p-7 shadow-sm"
        style={{
          backgroundColor: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-5">
            <div
              className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl text-2xl font-bold shadow-md"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-text-light)",
              }}
            >
              {initials}
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--color-text)" }}>
                  {user?.name || "Admin User"}
                </h1>
                <span
                  className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: "var(--color-surface-muted)",
                    color: "var(--color-primary-dark)",
                  }}
                >
                  {user?.role || "ADMIN"}
                </span>
              </div>
              <p className="text-xs font-normal" style={{ color: "var(--color-text-muted)" }}>
                {user?.email || "admin@system.local"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium"
              style={{
                borderColor: user?.isActive !== false ? "var(--color-success)" : "var(--color-error)",
                backgroundColor: user?.isActive !== false ? "var(--color-surface-muted)" : "var(--color-surface)",
                color: user?.isActive !== false ? "var(--color-success)" : "var(--color-error)",
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: user?.isActive !== false ? "var(--color-success)" : "var(--color-error)" }}
              />
              {user?.isActive !== false ? "Active Account" : "Suspended"}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Full-Width Profile Details Grid */}
      <div
        className="w-full rounded-2xl border p-6 sm:p-7 shadow-sm space-y-6"
        style={{
          backgroundColor: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
      >
        <div>
          <h2 className="text-lg font-bold tracking-tight" style={{ color: "var(--color-text)" }}>
            Profile Details
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>
            Account configuration and registration information stored in your database.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Name */}
          <div
            className="p-4 rounded-xl border"
            style={{
              borderColor: "var(--color-border-light)",
              backgroundColor: "var(--color-background)",
            }}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase" style={{ color: "var(--color-text-muted)" }}>
              <Icons.User />
              <span>Full Name</span>
            </div>
            <p className="text-sm font-semibold mt-1 truncate" style={{ color: "var(--color-text)" }}>
              {user?.name || "—"}
            </p>
          </div>

          {/* Email */}
          <div
            className="p-4 rounded-xl border"
            style={{
              borderColor: "var(--color-border-light)",
              backgroundColor: "var(--color-background)",
            }}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase" style={{ color: "var(--color-text-muted)" }}>
              <Icons.Mail />
              <span>Email Address <Icons.Lock /></span>
            </div>
            <p className="text-sm font-semibold mt-1 truncate" style={{ color: "var(--color-text)" }}>
              {user?.email || "—"}
            </p>
          </div>

          {/* Assigned Role */}
          <div
            className="p-4 rounded-xl border"
            style={{
              borderColor: "var(--color-border-light)",
              backgroundColor: "var(--color-background)",
            }}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase" style={{ color: "var(--color-text-muted)" }}>
              <Icons.ShieldCheck />
              <span>System Role</span>
            </div>
            <p className="text-sm font-semibold mt-1 capitalize" style={{ color: "var(--color-text)" }}>
              {user?.role || "ADMIN"}
            </p>
          </div>

          {/* Created At Date */}
          <div
            className="p-4 rounded-xl border"
            style={{
              borderColor: "var(--color-border-light)",
              backgroundColor: "var(--color-background)",
            }}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase" style={{ color: "var(--color-text-muted)" }}>
              <Icons.Calendar />
              <span>Joined On</span>
            </div>
            <p className="text-sm font-semibold mt-1" style={{ color: "var(--color-text)" }}>
              {formatDate(user?.createdAt)}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Full-Width Change Password Section */}
      <div
        className="w-full rounded-2xl border p-6 sm:p-7 shadow-sm space-y-6"
        style={{
          backgroundColor: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b" style={{ borderColor: "var(--color-border-light)" }}>
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl shrink-0" style={{ backgroundColor: "var(--color-surface-muted)", color: "var(--color-primary-dark)" }}>
              <Icons.Key />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight" style={{ color: "var(--color-text)" }}>
                Password & Security
              </h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>
                Update your account password to protect your admin dashboard access.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowForm((prev) => !prev);
              setLocalError("");
              dispatch(clearAuthError());
            }}
            className="px-4 py-2 text-xs font-semibold rounded-xl transition duration-150 shrink-0 text-center"
            style={{
              backgroundColor: showForm ? "var(--color-surface-muted)" : "var(--color-primary-dark)",
              color: showForm ? "var(--color-text)" : "var(--color-text-light)",
            }}
          >
            {showForm ? "Cancel Action" : "Change Password"}
          </button>
        </div>

        {/* Feedback banners */}
        {message && (
          <div
            className="flex items-center gap-3 rounded-xl border p-4 text-sm font-medium"
            style={{
              borderColor: "var(--color-success)",
              color: "var(--color-success)",
              backgroundColor: "var(--color-surface-muted)",
            }}
          >
            <Icons.CheckCircle />
            <span>{message} Redirecting to login session...</span>
          </div>
        )}

        {(error || localError) && (
          <div
            className="flex items-center gap-3 rounded-xl border p-4 text-sm font-medium"
            style={{
              borderColor: "var(--color-error)",
              color: "var(--color-error)",
              backgroundColor: "var(--color-surface-muted)",
            }}
          >
            <Icons.AlertCircle />
            <span>{localError || error}</span>
          </div>
        )}

        {!showForm ? (
          <div className="py-6 flex flex-col items-center justify-center text-center">
            <p className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>Password is configured</p>
            <p className="text-xs mt-1 max-w-sm" style={{ color: "var(--color-text-muted)" }}>
              To update your security password, click &ldquo;Change Password&rdquo; above.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="w-full space-y-6">
            {/* 3-Column Input Layout to fill empty space */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Current Password */}
              <div>
                <label htmlFor={currentPassId} className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--color-text-secondary)" }}>
                  Current Password
                </label>
                <div className="relative">
                  <input
                    id={currentPassId}
                    type={showPass.current ? "text" : "password"}
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    required
                    placeholder="••••••••"
                    className="h-11 w-full rounded-xl border px-3.5 pr-10 text-sm outline-none transition focus:ring-2"
                    style={{
                      borderColor: "var(--color-border)",
                      backgroundColor: "var(--color-surface)",
                      color: "var(--color-text)",
                    }}
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setShowPass((p) => ({ ...p, current: !p.current }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 opacity-70 hover:opacity-100"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {showPass.current ? <Icons.EyeOff /> : <Icons.Eye />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label htmlFor={newPassId} className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--color-text-secondary)" }}>
                  New Password
                </label>
                <div className="relative">
                  <input
                    id={newPassId}
                    type={showPass.new ? "text" : "password"}
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleChange}
                    required
                    minLength={6}
                    placeholder="Min 6 characters"
                    className="h-11 w-full rounded-xl border px-3.5 pr-10 text-sm outline-none transition focus:ring-2"
                    style={{
                      borderColor: "var(--color-border)",
                      backgroundColor: "var(--color-surface)",
                      color: "var(--color-text)",
                    }}
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setShowPass((p) => ({ ...p, new: !p.new }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 opacity-70 hover:opacity-100"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {showPass.new ? <Icons.EyeOff /> : <Icons.Eye />}
                  </button>
                </div>

                {formData.newPassword && (
                  <div className="mt-2 space-y-1">
                    <div className="flex gap-1 h-1.5 w-full bg-black/5 rounded-full overflow-hidden">
                      {[1, 2, 3, 4].map((step) => (
                        <div
                          key={step}
                          className={`flex-1 transition-all duration-300 ${
                            passStrength >= step
                              ? passStrength <= 2
                                ? "bg-amber-500"
                                : "bg-emerald-500"
                              : "bg-transparent"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-medium block" style={{ color: "var(--color-text-muted)" }}>
                      {passStrength <= 1 && "Weak"}
                      {passStrength === 2 && "Fair"}
                      {passStrength >= 3 && "Strong"}
                    </span>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor={confirmPassId} className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--color-text-secondary)" }}>
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id={confirmPassId}
                    type={showPass.confirm ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    minLength={6}
                    placeholder="Repeat new password"
                    className="h-11 w-full rounded-xl border px-3.5 pr-10 text-sm outline-none transition focus:ring-2"
                    style={{
                      borderColor: "var(--color-border)",
                      backgroundColor: "var(--color-surface)",
                      color: "var(--color-text)",
                    }}
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setShowPass((p) => ({ ...p, confirm: !p.confirm }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 opacity-70 hover:opacity-100"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {showPass.confirm ? <Icons.EyeOff /> : <Icons.Eye />}
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center h-11 px-6 text-sm font-semibold rounded-xl shadow-sm transition active:scale-[0.98] disabled:opacity-60"
                style={{
                  backgroundColor: "var(--color-primary-dark)",
                  color: "var(--color-text-light)",
                }}
              >
                {loading && <Icons.Spinner />}
                {loading ? "Updating..." : "Save New Password"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="h-11 px-4 text-sm font-medium rounded-xl border"
                style={{
                  borderColor: "var(--color-border)",
                  color: "var(--color-text-secondary)",
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}