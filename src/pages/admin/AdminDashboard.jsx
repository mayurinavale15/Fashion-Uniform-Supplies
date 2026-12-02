import React, { useEffect, useState } from "react";

import AdminHeader from "../../components/admin/layout/AdminHeader";
import StatCard from "../../components/admin/dashboard/StatCard";
import CategoryStats from "../../components/admin/dashboard/CategoryStats";
import RecentProducts from "../../components/admin/dashboard/RecentProducts";

import { getAdminProducts } from "../../api/productApi";
import { getCategories } from "../../api/categoryApi";
import { getContactRequests } from "../../api/contactRequestApi";

import {
  Package,
  Layers,
  MessageSquare,
  Shirt,
  PenSquare,
  Building2,
  Sparkles,
  Cog,
} from "lucide-react";

/* ============================================
   CATEGORY ICONS
============================================ */

// const CATEGORY_ICONS = {
//   garments: <Shirt className="w-4 h-4" />,
//   stationery: <PenSquare className="w-4 h-4" />,
//   healthcare: <Building2 className="w-4 h-4" />,
//   housekeeping: <Sparkles className="w-4 h-4" />,
//   industrial: <Cog className="w-4 h-4" />,
// };
const CATEGORY_ICONS = {
  "corporate uniforms": <Building2 className="w-4 h-4" />,
  "t-shirts": <Shirt className="w-4 h-4" />,
  shirts: <Shirt className="w-4 h-4" />,
  "safety jackets": <Cog className="w-4 h-4" />,
  aprons: <Layers className="w-4 h-4" />,
};

const getCategoryIcon = (name = "") =>
  CATEGORY_ICONS[name.toLowerCase()] || <Package className="w-4 h-4" />;

/* ============================================
   PRODUCT CATEGORY HELPERS
============================================ */

const getProductCategoryId = (product) =>
  product?.category?._id || product?.category || product?.categoryId || null;

const getProductCategoryName = (product) =>
  product?.category?.name || product?.categoryName || "Uncategorized";

/* ============================================
   DASHBOARD
============================================ */

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);

  // IMPORTANT:
  // This stores the actual total from MongoDB,
  // not just the 20 products returned on page 1.
  const [totalProducts, setTotalProducts] = useState(0);

  const [categories, setCategories] = useState([]);
  const [contactRequests, setContactRequests] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ============================================
     FETCH DASHBOARD DATA
  ============================================ */

  useEffect(() => {
    const fetchDashboardData = async () => {
      console.log("========================================");
      console.log("🚀 DASHBOARD: Starting data fetch...");
      console.log("========================================");

      try {
        setLoading(true);
        setError(null);

        console.log("📡 Calling dashboard APIs...");

        const [productsRes, categoriesRes, contactsRes] = await Promise.all([
          getAdminProducts(),
          getCategories(),
          getContactRequests(),
        ]);

        /* ========================================
           PRODUCT RESPONSE
        ======================================== */

        console.log("📦 PRODUCT API RESPONSE:");
        console.log(productsRes);

        /*
          Backend response should look like:

          {
            success: true,
            count: 20,
            total: 32,
            totalPages: 2,
            currentPage: 1,
            limit: 20,
            data: [...]
          }
        */

        const rawProducts = Array.isArray(productsRes)
          ? productsRes
          : productsRes?.data || [];

        const productTotal = Array.isArray(productsRes)
          ? productsRes.length
          : Number(productsRes?.total) || 0;

        console.log(
          "📦 Products returned in current page:",
          rawProducts.length,
        );

        console.log("📦 TOTAL PRODUCTS IN DATABASE:", productTotal);

        /* ========================================
           CATEGORY RESPONSE
        ======================================== */

        console.log("📂 CATEGORY API RESPONSE:");
        console.log(categoriesRes);

        const rawCategories = Array.isArray(categoriesRes)
          ? categoriesRes
          : categoriesRes?.data || [];

        console.log("📂 TOTAL CATEGORIES:", rawCategories.length);

        /* ========================================
           CONTACT RESPONSE
        ======================================== */

        console.log("📨 CONTACT API RESPONSE:");
        console.log(contactsRes);

        const rawContacts = Array.isArray(contactsRes)
          ? contactsRes
          : contactsRes?.data || [];

        console.log("📨 TOTAL CONTACT REQUESTS:", rawContacts.length);

        /* ========================================
           UPDATE STATES
        ======================================== */

        setProducts(rawProducts);

        // IMPORTANT
        setTotalProducts(productTotal);

        setCategories(rawCategories);
        setContactRequests(rawContacts);

        console.log("========================================");
        console.log("🎉 DASHBOARD DATA LOADED");
        console.log("========================================");
        console.log("Products on current page:", rawProducts.length);
        console.log("Total products:", productTotal);
        console.log("Categories:", rawCategories.length);
        console.log("Contacts:", rawContacts.length);
        console.log("========================================");
      } catch (err) {
        console.error("========================================");
        console.error("❌ DASHBOARD API ERROR");
        console.error(err);
        console.error("========================================");

        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);

        console.log("⏳ Dashboard loading finished.");
      }
    };

    fetchDashboardData();
  }, []);

  /* ============================================
     DEBUG STATE
  ============================================ */

  useEffect(() => {
    console.log("🔄 PRODUCTS STATE UPDATED");
    console.log("Products loaded:", products.length);
  }, [products]);

  useEffect(() => {
    console.log("🔄 TOTAL PRODUCTS STATE UPDATED");
    console.log("Total products:", totalProducts);
  }, [totalProducts]);

  useEffect(() => {
    console.log("🔄 CATEGORIES STATE UPDATED");
    console.log("Categories:", categories.length);
  }, [categories]);

  useEffect(() => {
    console.log("🔄 CONTACTS STATE UPDATED");
    console.log("Contacts:", contactRequests.length);
  }, [contactRequests]);

  /* ============================================
     PRODUCTS BY CATEGORY
  ============================================ */

  const categoryStats = categories.map((cat) => {
    const categoryId = cat._id || cat.id;

    const count = products.filter((product) => {
      const productCategoryId = getProductCategoryId(product);

      return String(productCategoryId) === String(categoryId);
    }).length;

    console.log(`📊 CATEGORY "${cat.name}" → ${count} products`);

    return {
      name: cat.name,
      count,
      icon: getCategoryIcon(cat.name),
    };
  });

  /* ============================================
     RECENT PRODUCTS
  ============================================ */

  const recentProducts = [...products]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 5)
    .map((product) => ({
      id: product._id || product.id,
      name: product.name,
      category: getProductCategoryName(product),
      price: product.price,
      icon: getCategoryIcon(getProductCategoryName(product)),
    }));

  /* ============================================
     DASHBOARD STATS
  ============================================ */

  const stats = [
    {
      icon: <Package className="h-5 w-5" />,

      // IMPORTANT:
      // Use totalProducts, NOT products.length
      value: loading ? "…" : String(totalProducts),

      label: "TOTAL PRODUCTS",

      iconBg: "bg-[#F7ECE1]",
      iconColor: "text-[#8A3A14]",
    },

    {
      icon: <Layers className="h-5 w-5" />,

      value: loading ? "…" : String(categories.length),

      label: "CATEGORIES",

      iconBg: "bg-[#EBF7EE]",
      iconColor: "text-[#2E7D32]",
    },

    {
      icon: <MessageSquare className="h-5 w-5" />,

      value: loading ? "…" : String(contactRequests.length),

      label: "TOTAL CONTACTS",

      iconBg: "bg-[#FDF2E9]",
      iconColor: "text-[#D97706]",
    },
  ];

  /* ============================================
     RENDER
  ============================================ */

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-[1600px] space-y-6">
        <AdminHeader />

        {/* ERROR */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        {/* ======================================
            TOP STAT CARDS
        ====================================== */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => {
            console.log("🎯 RENDERING STAT:", stat.label, "→", stat.value);

            return (
              <StatCard
                key={index}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
                iconBg={stat.iconBg}
                iconColor={stat.iconColor}
              />
            );
          })}
        </div>

        {/* ======================================
            ANALYTICS
        ====================================== */}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CategoryStats categories={categoryStats} />

          <RecentProducts products={recentProducts} />
        </div>
      </div>
    </div>
  );
}
