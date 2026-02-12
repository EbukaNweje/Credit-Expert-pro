import React from "react";
import { LucideIcon } from "lucide-react";

interface RecentActivityCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  timestamp: string;
  status: "success" | "pending" | "warning";
}

const statusColors = {
  success: "bg-[#16A34A]/10 text-[#16A34A]",
  pending: "bg-yellow-100 text-yellow-700",
  warning: "bg-[#DC2626]/10 text-[#DC2626]",
};

export default function RecentActivityCard({
  icon: Icon,
  title,
  description,
  timestamp,
  status,
}: RecentActivityCardProps) {
  return (
    <div className="flex gap-4 p-4 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors">
      <div className={`p-2 rounded-lg h-fit ${statusColors[status]}`}>
        <Icon size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900">{title}</p>
        <p className="text-sm text-gray-600 mt-1">{description}</p>
        <p className="text-xs text-gray-500 mt-2">{timestamp}</p>
      </div>
    </div>
  );
}
