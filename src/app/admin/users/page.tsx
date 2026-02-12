"use client";

import React, { useState } from "react";
import DataTable from "@/components/admin/DataTable";
import { Edit2, Trash2, Eye, Download, Plus, Search } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  status: "active" | "inactive" | "pending";
  joinDate: string;
  subscription: "free" | "pro" | "premium";
}

const usersData: User[] = [
  {
    id: "USR001",
    name: "John Doe",
    email: "john@example.com",
    status: "active",
    joinDate: "2024-01-15",
    subscription: "pro",
  },
  {
    id: "USR002",
    name: "Sarah Smith",
    email: "sarah@example.com",
    status: "active",
    joinDate: "2024-02-20",
    subscription: "premium",
  },
  {
    id: "USR003",
    name: "Michael Johnson",
    email: "michael@example.com",
    status: "pending",
    joinDate: "2024-03-10",
    subscription: "free",
  },
  {
    id: "USR004",
    name: "Emma Davis",
    email: "emma@example.com",
    status: "active",
    joinDate: "2024-01-25",
    subscription: "pro",
  },
  {
    id: "USR005",
    name: "David Wilson",
    email: "david@example.com",
    status: "inactive",
    joinDate: "2023-12-01",
    subscription: "free",
  },
  {
    id: "USR006",
    name: "Lisa Anderson",
    email: "lisa@example.com",
    status: "active",
    joinDate: "2024-02-14",
    subscription: "premium",
  },
];

const getStatusColor = (status: string) => {
  const colors = {
    active: "bg-[#16A34A]/10 text-[#16A34A]",
    inactive: "bg-gray-100 text-gray-700",
    pending: "bg-yellow-100 text-yellow-700",
  };
  return colors[status as keyof typeof colors] || colors.active;
};

const getSubscriptionColor = (subscription: string) => {
  const colors = {
    free: "text-gray-600",
    pro: "text-[#1E3A8A] font-semibold",
    premium: "text-[#DC2626] font-semibold",
  };
  return colors[subscription as keyof typeof colors];
};

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = usersData.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const columns = [
    { key: "id", label: "User ID", sortable: true },
    { key: "name", label: "Name", sortable: true },
    { key: "email", label: "Email", sortable: false },
    { key: "status", label: "Status", sortable: true },
    { key: "subscription", label: "Plan", sortable: true },
    { key: "joinDate", label: "Join Date", sortable: true },
  ];

  const tableData = filteredData.map((user) => ({
    ...user,
    status: (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}
      >
        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
      </span>
    ),
    subscription: (
      <span className={getSubscriptionColor(user.subscription)}>
        {user.subscription.toUpperCase()}
      </span>
    ),
  }));

  const rowActions = (row: Record<string, any>) => (
    <div className="flex items-center gap-2">
      <button
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        title="View"
      >
        <Eye size={16} className="text-gray-600" />
      </button>
      <button
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        title="Edit"
      >
        <Edit2 size={16} className="text-[#1E3A8A]" />
      </button>
      <button
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        title="Delete"
      >
        <Trash2 size={16} className="text-[#DC2626]" />
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Users Management</h2>
          <p className="text-gray-600 mt-2">
            Manage and monitor all platform users
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#1E3A8A] text-white px-4 py-2 rounded-lg hover:bg-[#0F172A] transition-colors font-medium">
          <Plus size={18} />
          Add User
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Total Users</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">2,847</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Active Users</p>
          <p className="text-2xl font-bold text-[#16A34A] mt-1">2,156</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Pending Verification</p>
          <p className="text-2xl font-bold text-yellow-700 mt-1">145</p>
        </div>
      </div>

      {/* Users Table */}
      <DataTable columns={columns} data={tableData} rowActions={rowActions} />
    </div>
  );
}
