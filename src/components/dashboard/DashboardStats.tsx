"use client";

import React from "react";

const DashboardStats: React.FC = () => {
  const stats = [
    {
      label: "Current Credit Score",
      value: "720",
      change: "+45 points",
      color: "#16A34A",
      icon: "📈",
    },
    {
      label: "Negative Items Removed",
      value: "8",
      change: "2 this month",
      color: "#1E3A8A",
      icon: "✓",
    },
    {
      label: "Active Services",
      value: "3",
      change: "Credit Sweep, Debt Consolidation, Business Funding",
      color: "#DC2626",
      icon: "💼",
    },
    {
      label: "Account Status",
      value: "Active",
      change: "Since 2024",
      color: "#1E3A8A",
      icon: "✓",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6 hover:shadow-lg transition-all"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[#0F172A]/70 text-sm font-medium">
                {stat.label}
              </p>
              <p className="text-3xl font-bold text-[#0F172A] mt-2">
                {stat.value}
              </p>
            </div>
            <div
              className="h-12 w-12 rounded-lg flex items-center justify-center text-lg"
              style={{ backgroundColor: `${stat.color}20` }}
            >
              {stat.icon}
            </div>
          </div>
          <p className="text-sm text-[#0F172A]/60">{stat.change}</p>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
