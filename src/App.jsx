import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";

import Home from "./pages/public/Home";
import AboutPage from "./pages/public/AboutPage";
import ProductsPage from "./pages/public/ProductsPage";
import Layout from "./components/layout/Layout";
import Login from "./pages/admin/Login";
import AdminRoutes from "./routes/AdminRoutes";
import { getProfile } from "../features/auth/authSlice";

import PublicRoute from "../src/routes/PublicRoute"

function App() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  useEffect(() => {
    // Only handle section navigation on Home
    if (location.pathname !== "/") {
      return;
    }

    const sectionId = location.state?.scrollTo;

    if (!sectionId) {
      return;
    }

    // Give React time to render the Home page
    const timer = setTimeout(() => {
      const element = document.getElementById(sectionId);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        // Remove the state after scrolling
        navigate("/", {
          replace: true,
          state: null,
        });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [location.pathname, location.state, navigate]);

  return (
    <Routes>
      {/* Public Website */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products" element={<ProductsPage />} />
      </Route>

      {/* Admin Login */}
      <Route
        path="/admin/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      {/* Admin Panel */}
      <Route path="/admin/*" element={<AdminRoutes />} />
    </Routes>
  );
}

export default App;
