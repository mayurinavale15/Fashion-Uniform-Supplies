import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { resetPassword, clearAuthError } from "../../../features/auth/authSlice";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, message } = useSelector((state) => state.auth);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    dispatch(clearAuthError());

    if (password !== confirmPassword) {
      setLocalError("Passwords do not match.");
      return;
    }

    const result = await dispatch(resetPassword({ token, password }));
    if (resetPassword.fulfilled.match(result)) {
      setTimeout(() => navigate("/admin/login"), 1800);
    }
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
          Reset Password
        </h1>
        <p
          className="mt-1 text-sm"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Enter a new password for your admin account.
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
            {message} Redirecting to login...
          </div>
        )}

        {(error || localError) && (
          <div
            className="mt-5 rounded-lg border px-4 py-3 text-sm"
            style={{
              borderColor: "var(--color-danger)",
              color: "var(--color-danger)",
              backgroundColor: "var(--color-surface)",
            }}
          >
            {localError || error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-xs font-semibold tracking-wider"
              style={{ color: "var(--color-primary-dark)" }}
            >
              NEW PASSWORD
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={8}
              className="h-11 w-full border px-3.5 text-sm outline-none"
              style={{
                borderRadius: "var(--radius-lg)",
                borderColor: "var(--color-border)",
                backgroundColor: "var(--color-surface)",
                color: "var(--color-text)",
              }}
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-xs font-semibold tracking-wider"
              style={{ color: "var(--color-primary-dark)" }}
            >
              CONFIRM PASSWORD
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={8}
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
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      </div>
    </main>
  );
}