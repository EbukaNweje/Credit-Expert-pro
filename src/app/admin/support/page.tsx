"use client";

import React, { useState } from "react";
import {
  HelpCircle,
  MessageSquare,
  Phone,
  Mail,
  Plus,
  Search,
} from "lucide-react";

interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  category: "billing" | "technical" | "general" | "account";
  status: "open" | "in-progress" | "resolved";
  createdDate: string;
  priority: "low" | "medium" | "high";
}

const supportTickets: SupportTicket[] = [
  {
    id: "TKT001",
    userId: "USR001",
    subject: "Cannot access my account",
    category: "account",
    status: "in-progress",
    createdDate: "2024-03-09",
    priority: "high",
  },
  {
    id: "TKT002",
    userId: "USR002",
    subject: "Billing inquiry about subscription",
    category: "billing",
    status: "resolved",
    createdDate: "2024-03-08",
    priority: "medium",
  },
  {
    id: "TKT003",
    userId: "USR003",
    subject: "Document upload error",
    category: "technical",
    status: "open",
    createdDate: "2024-03-10",
    priority: "high",
  },
  {
    id: "TKT004",
    userId: "USR004",
    subject: "Question about credit improvement",
    category: "general",
    status: "resolved",
    createdDate: "2024-03-07",
    priority: "low",
  },
  {
    id: "TKT005",
    userId: "USR005",
    subject: "Payment method update issue",
    category: "billing",
    status: "in-progress",
    createdDate: "2024-03-10",
    priority: "high",
  },
];

export default function SupportPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(
    null,
  );

  const filteredTickets = supportTickets.filter(
    (ticket) =>
      ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: "bg-blue-100 text-blue-800",
      medium: "bg-yellow-100 text-yellow-800",
      high: "bg-[#DC2626]/10 text-[#DC2626]",
    };
    return colors[priority as keyof typeof colors];
  };

  const getStatusColor = (status: string) => {
    const colors = {
      open: "bg-yellow-100 text-yellow-800",
      "in-progress": "bg-blue-100 text-blue-800",
      resolved: "bg-[#16A34A]/10 text-[#16A34A]",
    };
    return colors[status as keyof typeof colors];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <HelpCircle size={32} className="text-[#1E3A8A]" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Support Portal
              </h2>
              <p className="text-gray-600 mt-1">
                Manage customer support tickets and inquiries
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Support Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:border-gray-300 transition-all cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <MessageSquare className="text-[#1E3A8A]" size={24} />
            <h3 className="font-semibold text-gray-900">Live Chat</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Real-time support for users
          </p>
          <p className="text-2xl font-bold text-gray-900">12 active</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:border-gray-300 transition-all cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <Mail className="text-[#16A34A]" size={24} />
            <h3 className="font-semibold text-gray-900">Email Support</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Ticket-based email support
          </p>
          <p className="text-2xl font-bold text-gray-900">
            {supportTickets.length} tickets
          </p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:border-gray-300 transition-all cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <Phone className="text-[#DC2626]" size={24} />
            <h3 className="font-semibold text-gray-900">Phone Support</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Direct customer support hotline
          </p>
          <p className="text-2xl font-bold text-gray-900">1-800-XXX-XXXX</p>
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
              placeholder="Search by ticket ID or subject..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#1E3A8A] text-white rounded-lg hover:bg-[#0F172A] transition-colors font-medium">
            <Plus size={18} />
            New Ticket
          </button>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ticket List */}
        <div className="lg:col-span-1 bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">Support Tickets</h3>
          </div>
          <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
            {filteredTickets.map((ticket) => (
              <button
                key={ticket.id}
                onClick={() => setSelectedTicket(ticket)}
                className={`w-full text-left p-4 hover:bg-gray-50 transition-colors ${
                  selectedTicket?.id === ticket.id
                    ? "bg-blue-50 border-l-4 border-[#1E3A8A]"
                    : ""
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className="font-mono text-xs text-gray-600">{ticket.id}</p>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium flex-shrink-0 ${getPriorityColor(ticket.priority)}`}
                  >
                    {ticket.priority.charAt(0).toUpperCase() +
                      ticket.priority.slice(1)}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-900 line-clamp-2">
                  {ticket.subject}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {ticket.createdDate}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Ticket Details */}
        <div className="lg:col-span-2">
          {selectedTicket ? (
            <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  {selectedTicket.subject}
                </h3>
                <button className="px-4 py-2 bg-[#1E3A8A] text-white rounded-lg hover:bg-[#0F172A] font-medium text-sm">
                  Reply
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Ticket ID</p>
                  <p className="font-mono text-sm font-semibold text-gray-900">
                    {selectedTicket.id}
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Status</p>
                  <span
                    className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStatusColor(selectedTicket.status)}`}
                  >
                    {selectedTicket.status.charAt(0).toUpperCase() +
                      selectedTicket.status.slice(1)}
                  </span>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Category</p>
                  <p className="text-sm font-semibold text-gray-900 capitalize">
                    {selectedTicket.category}
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Priority</p>
                  <span
                    className={`inline-block px-2 py-1 rounded text-xs font-medium ${getPriorityColor(selectedTicket.priority)}`}
                  >
                    {selectedTicket.priority.charAt(0).toUpperCase() +
                      selectedTicket.priority.slice(1)}
                  </span>
                </div>
              </div>

              {/* Conversation */}
              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-medium text-gray-900 mb-4">Conversation</h4>
                <div className="space-y-4 max-h-48 overflow-y-auto">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0"></div>
                    <div className="bg-gray-50 rounded-lg p-3 flex-1">
                      <p className="text-xs font-medium text-gray-900">
                        Customer
                      </p>
                      <p className="text-sm text-gray-700 mt-1">
                        I'm having trouble accessing my account after resetting
                        my password.
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        2024-03-09 10:30 AM
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-[#1E3A8A] rounded-full flex-shrink-0"></div>
                    <div className="bg-[#1E3A8A]/10 rounded-lg p-3 flex-1">
                      <p className="text-xs font-medium text-[#1E3A8A]">
                        Support Agent
                      </p>
                      <p className="text-sm text-gray-700 mt-1">
                        I'll help you resolve this issue. Can you provide more
                        details about the error message you're seeing?
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        2024-03-09 10:45 AM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reply Input */}
              <div className="border-t border-gray-200 pt-4">
                <textarea
                  placeholder="Type your response..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] resize-none"
                  rows={4}
                />
                <div className="flex justify-end gap-3 mt-3">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium text-sm">
                    Cancel
                  </button>
                  <button className="px-4 py-2 bg-[#1E3A8A] text-white rounded-lg hover:bg-[#0F172A] font-medium text-sm">
                    Send Reply
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <HelpCircle size={48} className="text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">
                Select a ticket to view details and respond
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
