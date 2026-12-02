import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { forgotPassword, clearAuthError } from "../../../features/auth/authSlice";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, message } = useSelector((state) => state.auth);
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(clearAuthError());
    dispatch(forgotPassword(email));
  };

  return (
    <main
      className="flex min-h-screen items-center justify-center px-6"
      style={{ backgroundColor: "var(--color-surface-muted)" }}
    >
      <div className="w-full max-w-sm">
        <h1
          className="text-2xl font-extrabold tracking-tight"
          style={{ color: "var(--color-text)" }}
        >
          Forgot Password
        </h1>
        <p
          className="mt-1 text-sm"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Enter your admin email and we'll send you a reset link.
        </p>

        {message && (
          <div
            className="mt-5 rounded-lg border px-4 py-3 text-sm"
            style={{
              borderColor: "var(--color-primary)",
              color: "var(--color-primary-dark)",
              backgroundColor: "var(--color-surface)",
            }}
          >
            {message}
          </div>
        )}

        {error && (
          <div
            className="mt-5 rounded-lg border px-4 py-3 text-sm"
            style={{
              borderColor: "var(--color-danger)",
              color: "var(--color-danger)",
              backgroundColor: "var(--color-surface)",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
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
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="mayurinavale15@gmail.com"
              required
              className="h-11 w-full border px-3.5 text-sm outline-none"
              style={{
                borderRadius: "var(--radius-lg)",
                borderColor: "var(--color-border)",
                backgroundColor: "var(--color-surface)",
                color: "var(--color-text)",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="h-11 w-full text-sm font-semibold disabled:opacity-60"
            style={{
              borderRadius: "var(--radius-lg)",
              backgroundColor: "var(--color-primary-dark)",
              color: "var(--color-text-light)",
            }}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => navigate("/admin/login")}
            className="text-xs font-medium"
            style={{ color: "var(--color-text-secondary)" }}
          >
            ← Back to Login
          </button>
        </div>
      </div>
    </main>
  );
}