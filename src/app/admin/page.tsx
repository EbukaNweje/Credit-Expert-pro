"use client";

import React from "react";
import StatsCard from "@/components/admin/StatsCard";
import RecentActivityCard from "@/components/admin/RecentActivityCard";
import {
  Users,
  TrendingUp,
  CreditCard,
  AlertCircle,
  CheckCircle,
  Clock,
  Activity,
  Download,
} from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    {
      label: "Total Users",
      value: "2,847",
      icon: Users,
      trend: 12,
      color: "blue" as const,
    },
    {
      label: "Active Subscriptions",
      value: "1,243",
      icon: TrendingUp,
      trend: 8,
      color: "green" as const,
    },
    {
      label: "Total Revenue",
      value: "$124,550",
      icon: CreditCard,
      trend: 23,
      color: "purple" as const,
    },
    {
      label: "Pending Issues",
      value: "47",
      icon: AlertCircle,
      trend: -5,
      color: "red" as const,
    },
  ];

  const recentActivity = [
    {
      icon: CheckCircle,
      title: "User Verification Complete",
      description: "John Doe completed credit profile verification",
      timestamp: "2 hours ago",
      status: "success" as const,
    },
    {
      icon: CreditCard,
      title: "Payment Processed",
      description: "Monthly subscription payment received from Sarah Smith",
      timestamp: "4 hours ago",
      status: "success" as const,
    },
    {
      icon: AlertCircle,
      title: "Security Alert",
      description: "Unusual login attempt detected from IP 192.168.1.1",
      timestamp: "6 hours ago",
      status: "warning" as const,
    },
    {
      icon: Clock,
      title: "Account Pending Review",
      description: "New user account requires manual verification",
      timestamp: "1 day ago",
      status: "pending" as const,
    },
    {
      icon: Users,
      title: "New User Registration",
      description: "Michael Johnson registered for Credit Expert Pro",
      timestamp: "2 days ago",
      status: "success" as const,
    },
    {
      icon: Activity,
      title: "System Maintenance",
      description: "Database backup completed successfully",
      timestamp: "3 days ago",
      status: "success" as const,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">
          Welcome back, Admin
        </h2>
        <p className="text-gray-600 mt-2">
          Here's what's happening with your platform today
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatsCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
            color={stat.color}
          />
        ))}
      </div>

      {/* Charts and Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Revenue Trend
            </h3>
            <button className="flex items-center gap-2 text-[#1E3A8A] hover:text-[#0F172A] text-sm font-medium">
              <Download size={16} />
              Export
            </button>
          </div>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-gray-500">
              Revenue chart visualization will be displayed here
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">
            Quick Stats
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-600">Avg. User Age</span>
              <span className="font-semibold text-gray-900">34 years</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-600">Conversion Rate</span>
              <span className="font-semibold text-[#16A34A]">28.5%</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-600">Churn Rate</span>
              <span className="font-semibold text-[#DC2626]">2.3%</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-600">Support Tickets</span>
              <span className="font-semibold text-gray-900">156</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Recent Activity
          </h3>
        </div>
        <div className="divide-y divide-gray-200">
          {recentActivity.map((activity, idx) => (
            <RecentActivityCard
              key={idx}
              icon={activity.icon}
              title={activity.title}
              description={activity.description}
              timestamp={activity.timestamp}
              status={activity.status}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
