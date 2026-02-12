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
  CheckCircle,
} from "lucide-react";

interface VerifiedUser {
  id: string;
  name: string;
  email: string;
  creditScore: number;
  verificationDate: string;
  documents: number;
}

const verifiedUsersData: VerifiedUser[] = [
  {
    id: "VER001",
    name: "John Doe",
    email: "john@example.com",
    creditScore: 720,
    verificationDate: "2024-01-20",
    documents: 5,
  },
  {
    id: "VER002",
    name: "Sarah Smith",
    email: "sarah@example.com",
    creditScore: 810,
    verificationDate: "2024-02-25",
    documents: 8,
  },
  {
    id: "VER003",
    name: "Emma Davis",
    email: "emma@example.com",
    creditScore: 765,
    verificationDate: "2024-01-30",
    documents: 6,
  },
  {
    id: "VER004",
    name: "Lisa Anderson",
    email: "lisa@example.com",
    creditScore: 795,
    verificationDate: "2024-02-18",
    documents: 7,
  },
  {
    id: "VER005",
    name: "Jennifer Taylor",
    email: "jennifer@example.com",
    creditScore: 680,
    verificationDate: "2024-03-05",
    documents: 4,
  },
];

export default function VerifiedUsersPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = verifiedUsersData.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const columns = [
    { key: "id", label: "User ID", sortable: true },
    { key: "name", label: "Name", sortable: true },
    { key: "email", label: "Email", sortable: false },
    { key: "creditScore", label: "Credit Score", sortable: true },
    { key: "documents", label: "Documents", sortable: true },
    { key: "verificationDate", label: "Verified On", sortable: true },
  ];

  const getCreditScoreColor = (score: number) => {
    if (score >= 750) return "text-[#16A34A] font-semibold";
    if (score >= 700) return "text-blue-600 font-semibold";
    return "text-yellow-700 font-semibold";
  };

  const tableData = filteredData.map((user) => ({
    ...user,
    creditScore: (
      <span className={getCreditScoreColor(user.creditScore)}>
        {user.creditScore}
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
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CheckCircle size={32} className="text-[#16A34A]" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Verified Users
              </h2>
              <p className="text-gray-600 mt-1">
                Monitor verified credit profiles
              </p>
            </div>
          </div>
        </div>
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
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Total Verified</p>
          <p className="text-2xl font-bold text-[#16A34A] mt-1">18</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Avg. Credit Score</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">754</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">This Month</p>
          <p className="text-2xl font-bold text-[#1E3A8A] mt-1">5</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Success Rate</p>
          <p className="text-2xl font-bold text-purple-700 mt-1">94.2%</p>
        </div>
      </div>

      {/* Table */}
      <DataTable columns={columns} data={tableData} rowActions={rowActions} />
    </div>
  );
}
