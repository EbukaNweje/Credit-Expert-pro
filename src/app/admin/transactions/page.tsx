"use client";

import React, { useState } from "react";
import DataTable from "@/components/admin/DataTable";
import { Eye, Download, Plus, Search, CreditCard } from "lucide-react";

interface Transaction {
  id: string;
  userId: string;
  userName: string;
  amount: string;
  type: "credit" | "debit";
  status: "completed" | "pending" | "failed";
  date: string;
}

const transactionsData: Transaction[] = [
  {
    id: "TXN001",
    userId: "USR001",
    userName: "John Doe",
    amount: "$99.99",
    type: "debit",
    status: "completed",
    date: "2024-03-10",
  },
  {
    id: "TXN002",
    userId: "USR002",
    userName: "Sarah Smith",
    amount: "$199.99",
    type: "debit",
    status: "completed",
    date: "2024-03-10",
  },
  {
    id: "TXN003",
    userId: "USR003",
    userName: "Michael Johnson",
    amount: "$49.99",
    type: "debit",
    status: "pending",
    date: "2024-03-09",
  },
  {
    id: "TXN004",
    userId: "USR004",
    userName: "Emma Davis",
    amount: "$150.00",
    type: "credit",
    status: "completed",
    date: "2024-03-09",
  },
  {
    id: "TXN005",
    userId: "USR005",
    userName: "David Wilson",
    amount: "$99.99",
    type: "debit",
    status: "failed",
    date: "2024-03-08",
  },
  {
    id: "TXN006",
    userId: "USR006",
    userName: "Lisa Anderson",
    amount: "$299.99",
    type: "debit",
    status: "completed",
    date: "2024-03-08",
  },
  {
    id: "TXN007",
    userId: "USR001",
    userName: "John Doe",
    amount: "$25.00",
    type: "credit",
    status: "completed",
    date: "2024-03-07",
  },
  {
    id: "TXN008",
    userId: "USR002",
    userName: "Sarah Smith",
    amount: "$199.99",
    type: "debit",
    status: "completed",
    date: "2024-03-07",
  },
  {
    id: "TXN009",
    userId: "USR003",
    userName: "Michael Johnson",
    amount: "$50.00",
    type: "credit",
    status: "pending",
    date: "2024-03-06",
  },
  {
    id: "TXN010",
    userId: "USR004",
    userName: "Emma Davis",
    amount: "$99.99",
    type: "debit",
    status: "completed",
    date: "2024-03-06",
  },
  {
    id: "TXN011",
    userId: "USR005",
    userName: "David Wilson",
    amount: "$199.99",
    type: "debit",
    status: "completed",
    date: "2024-03-05",
  },
  {
    id: "TXN012",
    userId: "USR006",
    userName: "Lisa Anderson",
    amount: "$75.00",
    type: "credit",
    status: "completed",
    date: "2024-03-05",
  },
];

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = transactionsData.filter(
    (txn) =>
      txn.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.id.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const columns = [
    { key: "id", label: "Transaction ID", sortable: true },
    { key: "userName", label: "User Name", sortable: true },
    { key: "amount", label: "Amount", sortable: true },
    { key: "type", label: "Type", sortable: true },
    { key: "status", label: "Status", sortable: true },
    { key: "date", label: "Date", sortable: true },
  ];

  const getTypeColor = (type: string) => {
    return type === "debit"
      ? "text-[#DC2626] font-semibold"
      : "text-[#16A34A] font-semibold";
  };

  const getStatusColor = (status: string) => {
    const colors = {
      completed: "bg-[#16A34A]/10 text-[#16A34A]",
      pending: "bg-yellow-100 text-yellow-700",
      failed: "bg-[#DC2626]/10 text-[#DC2626]",
    };
    return colors[status as keyof typeof colors];
  };

  const tableData = filteredData.map((txn) => ({
    ...txn,
    type: (
      <span className={getTypeColor(txn.type)}>
        {txn.type === "debit" ? "↓" : "↑"}{" "}
        {txn.type.charAt(0).toUpperCase() + txn.type.slice(1)}
      </span>
    ),
    status: (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(txn.status)}`}
      >
        {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
      </span>
    ),
  }));

  const completedTransactions = transactionsData.filter(
    (t) => t.status === "completed",
  );
  const totalAmount = completedTransactions.reduce((sum, t) => {
    const amount = parseFloat(t.amount.replace("$", ""));
    return sum + amount;
  }, 0);

  const rowActions = (row: Record<string, any>) => (
    <button
      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
      title="View"
    >
      <Eye size={16} className="text-gray-600" />
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CreditCard size={32} className="text-purple-700" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Transactions</h2>
              <p className="text-gray-600 mt-1">
                Track all payment transactions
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
              placeholder="Search by user or transaction ID..."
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
          <p className="text-gray-600 text-sm">Total Transactions</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {transactionsData.length}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Completed</p>
          <p className="text-2xl font-bold text-[#16A34A] mt-1">
            {completedTransactions.length}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Pending</p>
          <p className="text-2xl font-bold text-yellow-700 mt-1">
            {transactionsData.filter((t) => t.status === "pending").length}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">Total Revenue</p>
          <p className="text-2xl font-bold text-purple-700 mt-1">
            ${totalAmount.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Table */}
      <DataTable columns={columns} data={tableData} rowActions={rowActions} />
    </div>
  );
}
