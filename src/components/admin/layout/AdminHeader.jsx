import React from "react";

const AdminHeader = ({
  tag = "OVERVIEW & ANALYTICS",
  title = "Dashboard",
  subtitle = "Catalog overview for Fashion & Uniform Supplies",
  action,
}) => {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        {/* {tag && (
          // <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F6EDE4] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8A3A14]">
          //   <span className="h-1.5 w-1.5 rounded-full bg-[#8A3A14]" />
          //   {tag}
          // </div>
        )} */}
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#241812]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-0.5 text-xs text-[#8C7B70]">{subtitle}</p>
        )}
      </div>

      {action && <div>{action}</div>}
    </header>
  );
};

export default AdminHeader;
