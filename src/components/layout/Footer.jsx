import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import logo from "../../assets/logo.png";
import { getPublicCategories } from "../../api/categoryApi";
import { categoryIcons, defaultCategoryIcon } from "../Category/categoryIcons";

const socialLinks = [
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "https://www.instagram.com/",
    color: "#E4405F",
  },
  {
    name: "Facebook",
    icon: FaFacebookF,
    href: "https://www.facebook.com/",
    color: "#1877F2",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/",
    color: "#0A66C2",
  },
  {
    name: "YouTube",
    icon: FaYoutube,
    href: "https://www.youtube.com/",
    color: "#FF0000",
  },
];

export default function Footer() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    getPublicCategories()
      .then((data) => {
        const newest = [...data]
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 4);
        setCategories(newest);
      })
      .catch((err) => console.error("Failed to load categories:", err));
  }, []);

  const handleCategoryClick = (e, categoryId) => {
    e.preventDefault();

    // Navigate to products page with category parameter
    navigate(`/products?category=${categoryId}`);

    // If already on /products, smoothly scroll directly past the hero section to the filter/grid
    setTimeout(() => {
      window.scrollTo({
        top: 420,
        behavior: "smooth",
      });
    }, 100);
  };

  return (
    <footer
      className="
        w-full
        border-t
        border-[var(--color-primary)]
        bg-[var(--color-footer)]
        text-neutral-300
      "
    >
      <div
        className="
          mx-auto
          flex
          w-full
          max-w-[1320px]
          flex-col
          px-5
          py-8
          sm:px-6
          sm:py-10
          lg:px-6
        "
      >
        {/* Main Footer */}
        <div
          className="
            grid
            grid-cols-1
            gap-8
            md:grid-cols-[1.6fr_0.9fr_1.1fr]
            md:gap-10
            lg:gap-14
          "
        >
          {/* Company */}
          <div>
            {/* Logo */}
            <a
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="Fashion & Uniform Supplies Home"
            >
              <div
                className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  overflow-hidden
                  rounded-full
                  bg-white
                  p-1
                  shadow-sm
                "
              >
                <img
                  src={logo}
                  alt="Fashion & Uniform Supplies Logo"
                  className="h-full w-full object-contain"
                />
              </div>

              <span
                className="
                  text-lg
                  font-extrabold
                  leading-none
                  tracking-tight
                  text-[var(--color-primary)]
                "
              >
               Fashion & Uniform
               <br />
               Supplies
              </span>
            </a>

            {/* Company Description */}
            <p
              className="
                mt-3
                max-w-[480px]
                text-xs
                leading-relaxed
                text-neutral-300
                sm:text-sm
              "
            >
              A reliable source for Corporate Uniforms, T-Shirts, Shirts,
Safety Jackets and Aprons. Fashion & Uniform Supplies offers
clothing and uniform solutions for businesses and organizations.
            </p>

            {/* Social Media */}
            {/* <div
              className="
                mt-4
                inline-block
                rounded-xl
                px-4
                py-3
                shadow-sm
              "
            >
              <p
                className="
                  mb-2
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-wider
                  text-[var(--color-primary)]
                "
              >
                Follow Us
              </p>

              <div className="flex items-center gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Plus Enterprises on ${social.name}`}
                      title={social.name}
                      className="
                        group
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-neutral-200
                        bg-white
                        transition-all
                        duration-200
                        hover:-translate-y-0.5
                        hover:shadow-md
                      "
                      style={{
                        color: social.color,
                      }}
                    >
                      <Icon
                        size={15}
                        className="
                          transition-transform
                          duration-200
                          group-hover:scale-110
                        "
                      />
                    </a>
                  );
                })}
              </div>
            </div> */}
          </div>

          {/* Categories */}
          <div>
            <h3
              className="
                text-[11px]
                font-bold
                uppercase
                tracking-wider
                pb-6
                text-[var(--color-primary)]
              "
            >
              Categories
            </h3>

            <ul className="mt-3 space-y-2">
              {categories.map((category) => {
                const Icon =
                  categoryIcons[category.name] || defaultCategoryIcon;

                return (
                  <li key={category._id}>
                    <button
                      type="button"
                      onClick={(e) => handleCategoryClick(e, category._id)}
                      className="
                        group
                        flex
                        items-center
                        gap-2.5
                        text-left
                        text-xs
                        text-neutral-300
                        transition-colors
                        duration-200
                        hover:text-white
                        sm:text-sm
                      "
                    >
                      <Icon
                        size={16}
                        strokeWidth={1.8}
                        className="
                          shrink-0
                          text-neutral-400
                          transition-colors
                          group-hover:text-[var(--color-primary-light)]
                        "
                      />

                      <span>{category.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="
                text-[11px]
                font-bold
                uppercase
                tracking-wider
                text-[var(--color-primary)]
              "
            >
              Contact
            </h3>

            <div className="mt-3 space-y-2.5">
              {/* Phone */}
              <a
                href="tel:+919834867102"
                aria-label="Call Fashion & Uniform Supplies"
                className="
                  group
                  flex
                  items-center
                  gap-2.5
                  text-xs
                  text-neutral-300
                  transition-colors
                  duration-200
                  hover:text-white
                  sm:text-sm
                "
              >
                <Phone
                  size={16}
                  strokeWidth={1.8}
                  className="
                    shrink-0
                    text-neutral-400
                    transition-colors
                    group-hover:text-[var(--color-primary-light)]
                  "
                />

                <span>+91 98348 67102</span>
              </a>

              {/* Email */}
              <a
                href="mailto:mayurinavale15@gmail.com"
                aria-label="Email Fashion & Uniform Supplies"
                className="
                  group
                  flex
                  items-center
                  gap-2.5
                  text-xs
                  text-neutral-300
                  transition-colors
                  duration-200
                  hover:text-white
                  sm:text-sm
                "
              >
                <Mail
                  size={16}
                  strokeWidth={1.8}
                  className="
                    shrink-0
                    text-neutral-400
                    transition-colors
                    group-hover:text-[var(--color-primary-light)]
                  "
                />

                <span className="break-all">mayurinavale15@gmail.com</span>
              </a>

              {/* Address */}
              <div
                className="
                  flex
                  items-start
                  gap-2.5
                  text-xs
                  leading-relaxed
                  text-neutral-300
                  sm:text-sm
                "
              >
                <MapPin
                  size={16}
                  strokeWidth={1.8}
                  className="
                    mt-0.5
                    shrink-0
                    text-neutral-400
                  "
                />

                <p>
                  Near Dhere Company, Fursungi,
                  <br />
                   Hadapsar, Pune, Maharashtra - 412308,
                  <br />
                  INDIA.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="
            mt-6
            border-t
            border-neutral-800
          "
        />

        {/* Copyright */}
        <div
          className="
            flex
            flex-col
            items-center
            justify-between
            gap-2
            pt-2
            sm:flex-row
          "
        >
          <p className="text-[11px] text-neutral-400 sm:text-xs">
            <a
              href="https://softgridinfo.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="
      font-medium
      text-neutral-300
      transition-colors
      duration-200
      hover:text-[var(--color-primary-light)]
      hover:underline
      underline-offset-2
    "
            >
              © 2026 Fashion & Uniform Supplies. All rights reserved. | Design and development by Softgrid Info Pvt. Ltd.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
