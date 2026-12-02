import React from "react";

export default function StatCard({
  icon: Icon,
  value,
  label,
  iconBg = "bg-[#F7ECE1]",
  iconColor = "text-[#8A3A14]",
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-[#E7DDD4] bg-white p-5 shadow-[0_2px_8px_rgba(36,24,18,0.04)]">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C7B70]">
          {label}
        </p>
        <h3 className="mt-1 text-2xl font-bold text-[#241812]">{value}</h3>
      </div>
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
      >
        {Icon}
      </div>
    </div>
  );
}
