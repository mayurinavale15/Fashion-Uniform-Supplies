import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../../assets/logo.png";

const links = [
  {
    name: "Home",
    path: "/",
    type: "route",
  },
  {
    name: "Categories",
    section: "categories",
    type: "section",
  },
  {
    name: "Products",
    path: "/products",
    type: "route",
  },
  {
    name: "About",
    path: "/about",
    type: "route",
  },
  {
    name: "Contact",
    section: "contact",
    type: "section",
  },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu whenever route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Close menu with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleSectionNavigation = (sectionId) => {
    closeMobileMenu();

    // Already on Home
    if (location.pathname === "/") {
      const element = document.getElementById(sectionId);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      return;
    }

    // Go to Home and pass section name
    navigate("/", {
      state: {
        scrollTo: sectionId,
      },
    });
  };

  const handleLogoClick = () => {
    closeMobileMenu();
  };

  return (
    <>
      {/* Navbar */}
      <header
        className="
    sticky
    top-0
    z-50
    w-full
    border-b
    border-[var(--color-border)]
    bg-[var(--color-surface)]
  "
      >
        <div
          className="
            mx-auto
            flex
            min-h-[70px]
            w-full
            max-w-[1272px]
            items-center
            justify-between
            px-6
            sm:px-8
            lg:px-10
          "
        >
          {/* Logo */}
          <Link
            to="/"
            onClick={handleLogoClick}
            className="group flex items-center gap-3"
            aria-label="Fashion & Uniform Supplies Home"
          >
            <img
              src={logo}
              alt="Fashion & Uniform Supplies Logo"
              className="
                h-9
                w-auto
                object-contain
                transition-transform
                duration-200
                group-hover:scale-105
              "
            />

            <span
              className="
                max-w-[105px]
                text-base
                font-bold
                leading-[1.05]
                tracking-tight
                text-black
                transition-colors
                duration-200
                group-hover:text-[var(--color-primary)]
              "
            >
              Fashion & Uniform Supplies
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="
              hidden
              items-center
              gap-7
              md:flex
              lg:gap-8
            "
          >
            {links.map((link) => {
              // Categories / Contact
              if (link.type === "section") {
                return (
                  <button
                    key={link.name}
                    type="button"
                    onClick={() => handleSectionNavigation(link.section)}
                    className="
                      group
                      relative
                      text-xs
                      font-medium
                      text-black
                      transition-all
                      duration-200
                      hover:-translate-y-0.5
                      hover:text-[var(--color-primary)]
                      lg:text-sm
                    "
                  >
                    {link.name}

                    <span
                      className="
                        absolute
                        -bottom-1
                        left-0
                        h-0.5
                        w-0
                        rounded-full
                        bg-[var(--color-primary)]
                        transition-all
                        duration-200
                        group-hover:w-full
                      "
                    />
                  </button>
                );
              }

              // Home / Products / About
              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `
                      group
                      relative
                      text-xs
                      font-medium
                      transition-all
                      duration-200
                      hover:-translate-y-0.5
                      lg:text-sm
                      ${
                        isActive
                          ? "text-[var(--color-primary)]"
                          : "text-black hover:text-[var(--color-primary)]"
                      }
                    `
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}

                      <span
                        className={`
                          absolute
                          -bottom-1
                          left-0
                          h-0.5
                          rounded-full
                          bg-[var(--color-primary)]
                          transition-all
                          duration-200
                          ${isActive ? "w-full" : "w-0 group-hover:w-full"}
                        `}
                      />
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="
              relative
              z-[60]
              rounded-md
              p-2
              text-black
              transition-all
              duration-200
              hover:-translate-y-0.5
              hover:text-[var(--color-primary)]
              md:hidden
            "
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span
              className={`
                block
                h-0.5
                w-6
                bg-current
                transition-all
                duration-300
                ${isMobileMenuOpen ? "translate-y-2 rotate-45" : ""}
              `}
            />

            <span
              className={`
                mt-1.5
                block
                h-0.5
                w-6
                bg-current
                transition-all
                duration-300
                ${isMobileMenuOpen ? "opacity-0" : "opacity-100"}
              `}
            />

            <span
              className={`
                mt-1.5
                block
                h-0.5
                w-6
                bg-current
                transition-all
                duration-300
                ${isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}
              `}
            />
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          className={`
            absolute
            left-0
            right-0
            top-full
            border-b
            border-[var(--color-border)]
            bg-[var(--color-surface)]
            shadow-lg
            transition-all
            duration-300
            md:hidden
            ${
              isMobileMenuOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-3 opacity-0"
            }
          `}
        >
          <nav className="mx-auto w-full max-w-[1272px] px-6 py-4 sm:px-8">
            <div className="flex flex-col">
              {links.map((link) => {
                // Categories / Contact
                if (link.type === "section") {
                  return (
                    <button
                      key={link.name}
                      type="button"
                      onClick={() => handleSectionNavigation(link.section)}
                      className="
                        group
                        flex
                        w-full
                        items-center
                        justify-between
                        border-b
                        border-[var(--color-border)]
                        py-4
                        text-left
                        text-sm
                        font-medium
                        text-black
                        transition-colors
                        duration-200
                        last:border-b-0
                        hover:text-[var(--color-primary)]
                      "
                    >
                      <span>{link.name}</span>

                      <span
                        className="
                          text-[var(--color-primary)]
                          opacity-0
                          transition-all
                          duration-200
                          group-hover:translate-x-1
                          group-hover:opacity-100
                        "
                      >
                        →
                      </span>
                    </button>
                  );
                }

                // Home / Products / About
                return (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `
                        group
                        flex
                        w-full
                        items-center
                        justify-between
                        border-b
                        border-[var(--color-border)]
                        py-4
                        text-sm
                        font-medium
                        transition-colors
                        duration-200
                        last:border-b-0
                        ${
                          isActive
                            ? "text-[var(--color-primary)]"
                            : "text-black hover:text-[var(--color-primary)]"
                        }
                      `
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.name}</span>

                        <span
                          className={`
                            transition-all
                            duration-200
                            ${
                              isActive
                                ? "translate-x-1 opacity-100"
                                : "opacity-0 group-hover:translate-x-1 group-hover:opacity-100"
                            }
                          `}
                        >
                          →
                        </span>
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
          className="
            fixed
            inset-0
            z-40
            bg-black/10
            md:hidden
          "
        />
      )}
    </>
  );
}
