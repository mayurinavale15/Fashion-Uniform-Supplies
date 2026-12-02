import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Box,
  Layers,
  MessageSquareText,
  User,
  LogOut,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { logoutUser } from "../../../../features/auth/authSlice";
import logo from "../../../assets/logo.png";

const AdminSidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const navItems = [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      label: "Products",
      path: "/admin/products",
      icon: <Box className="w-5 h-5" />,
    },
    {
      label: "Categories",
      path: "/admin/categories",
      icon: <Layers className="w-5 h-5" />,
    },
    {
      label: "Contact Requests",
      path: "/admin/contact-requests",
      icon: <MessageSquareText className="w-5 h-5" />,
    },
    {
      label: "Profile",
      path: "/admin/profile",
      icon: <User className="w-5 h-5" />,
    },
  ];

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/admin/login", { replace: true });
  };

  return (
    <aside className="w-60 bg-[#160E0A] text-[#F3EDE8] flex flex-col justify-between py-6 px-4 shrink-0 select-none">
      <div>
        {/* Brand */}
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="w-10 h-10 rounded-full bg-[#ffffff] flex items-center justify-center shadow-inner overflow-hidden">
            <img
              src={logo}
              alt="Fashion & Uniform Supplies"
              className="w-full h-full object-contain p-1.5"
            />
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-white leading-tight">
              Fashion & Uniform Supplies
            </h2>

            <span className="text-[11px] text-[#A69B95]">Admin Panel</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#9A5313] text-white shadow-sm font-semibold"
                    : "text-[#A69B95] hover:text-white hover:bg-[#261B15]"
                }`
              }
            >
              <span className="shrink-0">{item.icon}</span>

              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Logout */}
      <div className="pt-4 border-t border-[#291B14]">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3.5 py-2.5 w-full rounded-xl text-sm text-[#A69B95] hover:text-white hover:bg-[#261B15] transition-colors"
        >
          <LogOut className="w-4 h-4" />

          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
