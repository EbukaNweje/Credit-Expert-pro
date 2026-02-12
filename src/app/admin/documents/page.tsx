"use client";

import React, { useState } from "react";
import DataTable from "@/components/admin/DataTable";
import { Download, Plus, Search, FileText, Eye, Trash2 } from "lucide-react";

interface Document {
  id: string;
  fileName: string;
  type: string;
  uploadedBy: string;
  uploadDate: string;
  size: string;
  status: "verified" | "pending" | "rejected";
}

const documentsData: Document[] = [
  {
    id: "DOC001",
    fileName: "John_Doe_Tax_Return_2023.pdf",
    type: "Tax Return",
    uploadedBy: "John Doe",
    uploadDate: "2024-03-08",
    size: "2.3 MB",
    status: "verified",
  },
  {
    id: "DOC002",
    fileName: "Sarah_Smith_ID_Verification.pdf",
    type: "ID Document",
    uploadedBy: "Sarah Smith",
    uploadDate: "2024-03-09",
    size: "1.8 MB",
    status: "verified",
  },
  {
    id: "DOC003",
    fileName: "Michael_Johnson_Bank_Statement.pdf",
    type: "Bank Statement",
    uploadedBy: "Michael Johnson",
    uploadDate: "2024-03-10",
    size: "3.1 MB",
    status: "pending",
  },
  {
    id: "DOC004",
    fileName: "Emma_Davis_Proof_of_Income.pdf",
    type: "Income Proof",
    uploadedBy: "Emma Davis",
    uploadDate: "2024-03-07",
    size: "1.5 MB",
    status: "verified",
  },
  {
    id: "DOC005",
    fileName: "David_Wilson_Credit_Report.pdf",
    type: "Credit Report",
    uploadedBy: "David Wilson",
    uploadDate: "2024-03-06",
    size: "0.9 MB",
    status: "rejected",
  },
];

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = documentsData.filter(
    (doc) =>
      doc.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.uploadedBy.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const columns = [
    { key: "id", label: "Document ID", sortable: true },
    { key: "fileName", label: "File Name", sortable: true },
    { key: "type", label: "Type", sortable: true },
    { key: "uploadedBy", label: "Uploaded By", sortable: true },
    { key: "uploadDate", label: "Upload Date", sortable: true },
    { key: "status", label: "Status", sortable: true },
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      verified: "bg-[#16A34A]/10 text-[#16A34A]",
      pending: "bg-yellow-100 text-yellow-700",
      rejected: "bg-[#DC2626]/10 text-[#DC2626]",
    };
    return colors[status as keyof typeof colors];
  };

  const tableData = filteredData.map((doc) => ({
    ...doc,
    status: (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}
      >
        {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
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
        title="Download"
      >
        <Download size={16} className="text-[#1E3A8A]" />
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
          <div className="flex items-center gap-2">
            <FileText size={32} className="text-yellow-600" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Document Management
              </h2>
              <p className="text-gray-600 mt-1">
                Manage user uploaded documents and files
              </p>
            </div>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-[#1E3A8A] text-white px-4 py-2 rounded-lg hover:bg-[#0F172A] transition-colors font-medium">
          <Plus size={18} />
          Upload Document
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
              placeholder="Search by file name or user..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Total Documents</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {documentsData.length}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Verified</p>
          <p className="text-2xl font-bold text-[#16A34A] mt-1">
            {documentsData.filter((d) => d.status === "verified").length}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Pending Review</p>
          <p className="text-2xl font-bold text-yellow-700 mt-1">
            {documentsData.filter((d) => d.status === "pending").length}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Rejected</p>
          <p className="text-2xl font-bold text-[#DC2626] mt-1">
            {documentsData.filter((d) => d.status === "rejected").length}
          </p>
        </div>
      </div>

      {/* Table */}
      <DataTable columns={columns} data={tableData} rowActions={rowActions} />
    </div>
  );
}
