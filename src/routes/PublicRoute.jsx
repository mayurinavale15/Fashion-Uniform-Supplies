import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const { isAuthenticated, authChecked } = useSelector(
    (state) => state.auth
  );

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p style={{ color: "var(--color-text-secondary)" }}>
          Loading...
        </p>
      </div>
    );
  }

  // Already logged in → don't allow login page
  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return children;
};

export default PublicRoute;