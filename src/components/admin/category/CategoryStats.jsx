import React from "react";
import {
  Layers,
  CheckCircle2,
  XCircle,
  Image as ImageIcon,
} from "lucide-react";

export default function CategoryStats({ categories = [] }) {
  const total = categories.length;
  const active = categories.filter((c) => c.status === "Active").length;
  const inactive = categories.filter((c) => c.status === "Inactive").length;
  const withImages = categories.filter((c) => Boolean(c.image)).length;

  const stats = [
    {
      label: "TOTAL CATEGORIES",
      value: total,
      icon: Layers,
      iconBg: "bg-[#F7ECE1]",
      iconColor: "text-[#8A3A14]",
    },
    {
      label: "ACTIVE",
      value: active,
      icon: CheckCircle2,
      iconBg: "bg-[#EBF7EE]",
      iconColor: "text-[#2E7D32]",
    },
    {
      label: "INACTIVE",
      value: inactive,
      icon: XCircle,
      iconBg: "bg-[#FDF2E9]",
      iconColor: "text-[#D97706]",
    },
    {
      label: "WITH IMAGES",
      value: withImages,
      icon: ImageIcon,
      iconBg: "bg-[#EBF3FC]",
      iconColor: "text-[#1E88E5]",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="flex items-center justify-between rounded-2xl border border-[#E7DDD4] bg-white p-5 shadow-[0_2px_8px_rgba(36,24,18,0.04)]"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C7B70]">
                {stat.label}
              </p>
              <h3 className="mt-1 text-2xl font-bold text-[#241812]">
                {stat.value}
              </h3>
            </div>
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconBg} ${stat.iconColor}`}
            >
              <Icon className="h-5 w-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
