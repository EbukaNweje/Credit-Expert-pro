"use client";

import React, { useState } from "react";
import DataTable from "@/components/admin/DataTable";
import {
  Edit2,
  Trash2,
  Eye,
  Download,
  Plus,
  Search,
  TrendingUp,
} from "lucide-react";

interface Service {
  id: string;
  name: string;
  description: string;
  users: number;
  revenue: string;
  status: "active" | "inactive";
}

const servicesData: Service[] = [
  {
    id: "SRV001",
    name: "Credit Repair Pro",
    description: "Complete credit profile repair",
    users: 1243,
    revenue: "$78,560",
    status: "active",
  },
  {
    id: "SRV002",
    name: "Score Boost",
    description: "Fast credit score improvement",
    users: 856,
    revenue: "$45,230",
    status: "active",
  },
  {
    id: "SRV003",
    name: "Tradeline Builder",
    description: "Authorized user tradeline setup",
    users: 542,
    revenue: "$38,960",
    status: "active",
  },
  {
    id: "SRV004",
    name: "Dispute Management",
    description: "Professional dispute resolution",
    users: 634,
    revenue: "$42,150",
    status: "active",
  },
  {
    id: "SRV005",
    name: "Premium Coaching",
    description: "1-on-1 credit coaching sessions",
    users: 234,
    revenue: "$28,080",
    status: "active",
  },
  {
    id: "SRV006",
    name: "Legacy Program",
    description: "Deprecated - old service",
    users: 12,
    revenue: "$1,440",
    status: "inactive",
  },
];

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = servicesData.filter(
    (service) =>
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const columns = [
    { key: "id", label: "Service ID", sortable: true },
    { key: "name", label: "Service Name", sortable: true },
    { key: "description", label: "Description", sortable: false },
    { key: "users", label: "Active Users", sortable: true },
    { key: "revenue", label: "Revenue", sortable: true },
    { key: "status", label: "Status", sortable: true },
  ];

  const tableData = filteredData.map((service) => ({
    ...service,
    status: (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium ${
          service.status === "active"
            ? "bg-[#16A34A]/10 text-[#16A34A]"
            : "bg-gray-100 text-gray-700"
        }`}
      >
        {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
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

  const totalRevenue = servicesData.reduce(
    (sum, service) =>
      sum + parseInt(service.revenue.replace("$", "").replace(",", "")),
    0,
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp size={32} className="text-[#1E3A8A]" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Services Management
              </h2>
              <p className="text-gray-600 mt-1">
                Monitor all credit services offerings
              </p>
            </div>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-[#1E3A8A] text-white px-4 py-2 rounded-lg hover:bg-[#0F172A] transition-colors font-medium">
          <Plus size={18} />
          Add Service
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by service name..."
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
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Total Services</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {servicesData.length}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Active Services</p>
          <p className="text-2xl font-bold text-[#16A34A] mt-1">
            {servicesData.filter((s) => s.status === "active").length}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Total Users</p>
          <p className="text-2xl font-bold text-[#1E3A8A] mt-1">
            {servicesData.reduce((sum, s) => sum + s.users, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Total Revenue</p>
          <p className="text-2xl font-bold text-purple-700 mt-1">
            ${(totalRevenue / 1000).toFixed(0)}K
          </p>
        </div>
      </div>

      {/* Table */}
      <DataTable columns={columns} data={tableData} rowActions={rowActions} />
    </div>
  );
}
