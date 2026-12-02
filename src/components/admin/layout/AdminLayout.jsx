import React from "react";
import AdminSidebar from "./AdminSidebar";

const AdminLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-[#FDF8F3] font-sans antialiased text-[#2D1B13]">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <main className="flex-1 px-8 py-7 overflow-y-auto max-h-screen">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
