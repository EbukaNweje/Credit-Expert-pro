"use client";

import React from "react";
import Link from "next/link";

const RecentActivity: React.FC = () => {
  const activities = [
    {
      title: "Credit Sweep Service Started",
      description: "Your credit sweep service has been initiated",
      date: "2 hours ago",
      status: "In Progress",
      icon: "🔄",
    },
    {
      title: "Payment Received",
      description: "Monthly service payment processed successfully",
      date: "1 day ago",
      status: "Completed",
      icon: "✓",
    },
    {
      title: "Negative Item Removed",
      description: "Late payment from 2021 successfully removed",
      date: "3 days ago",
      status: "Completed",
      icon: "🎉",
    },
    {
      title: "Credit Report Updated",
      description: "Your credit report has been updated with latest changes",
      date: "5 days ago",
      status: "Completed",
      icon: "📊",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] overflow-hidden">
      <div className="px-6 py-4 border-b border-[#e6eef8]">
        <h2 className="text-xl font-bold text-[#0F172A]">Recent Activity</h2>
      </div>

      <div className="divide-y divide-[#e6eef8]">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="px-6 py-4 hover:bg-[#f8fafc] transition-colors"
          >
            <div className="flex items-start gap-4">
              <div className="text-2xl">{activity.icon}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-[#0F172A]">
                    {activity.title}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      activity.status === "Completed"
                        ? "bg-[#16A34A]/10 text-[#16A34A]"
                        : "bg-[#1E3A8A]/10 text-[#1E3A8A]"
                    }`}
                  >
                    {activity.status}
                  </span>
                </div>
                <p className="text-sm text-[#0F172A]/70 mb-2">
                  {activity.description}
                </p>
                <p className="text-xs text-[#0F172A]/50">{activity.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 py-4 bg-[#f8fafc] border-t border-[#e6eef8]">
        <Link href="/dashboard/support">
          <button className="text-[#1E3A8A] hover:text-[#163468] text-sm font-medium underline">
            View all activity →
          </button>
        </Link>
      </div>
    </div>
  );
};

export default RecentActivity;
