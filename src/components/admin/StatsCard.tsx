import React from "react";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
  color: "blue" | "green" | "red" | "purple";
}

export default function StatsCard({
  label,
  value,
  icon: Icon,
  trend,
  color,
}: StatsCardProps) {
  const colorClasses = {
    blue: "bg-[#1E3A8A]/10 text-[#1E3A8A]",
    green: "bg-[#16A34A]/10 text-[#16A34A]",
    red: "bg-[#DC2626]/10 text-[#DC2626]",
    purple: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:border-gray-300 transition-all">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {trend !== undefined && (
            <p
              className={`text-sm mt-2 ${trend >= 0 ? "text-[#16A34A]" : "text-[#DC2626]"}`}
            >
              {trend >= 0 ? "+" : ""}
              {trend}% from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}
