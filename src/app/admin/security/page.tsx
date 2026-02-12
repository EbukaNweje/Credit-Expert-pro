"use client";

import React, { useState } from "react";
import {
  ShieldAlert,
  AlertTriangle,
  Lock,
  Eye,
  Download,
  RefreshCw,
} from "lucide-react";

interface SecurityEvent {
  id: string;
  type: "login" | "failed_login" | "password_change" | "permission_change";
  description: string;
  timestamp: string;
  ipAddress: string;
  status: "safe" | "suspicious" | "blocked";
}

const securityEvents: SecurityEvent[] = [
  {
    id: "SEC001",
    type: "login",
    description: "Admin login from Mac OS",
    timestamp: "2024-03-10 10:30 AM",
    ipAddress: "192.168.1.100",
    status: "safe",
  },
  {
    id: "SEC002",
    type: "failed_login",
    description: "5 failed login attempts detected",
    timestamp: "2024-03-10 09:45 AM",
    ipAddress: "203.0.113.42",
    status: "suspicious",
  },
  {
    id: "SEC003",
    type: "password_change",
    description: "Admin password changed",
    timestamp: "2024-03-09 03:20 PM",
    ipAddress: "192.168.1.100",
    status: "safe",
  },
  {
    id: "SEC004",
    type: "login",
    description: "Admin login from Windows",
    timestamp: "2024-03-09 02:15 PM",
    ipAddress: "192.168.1.100",
    status: "safe",
  },
  {
    id: "SEC005",
    type: "permission_change",
    description: "User permissions modified",
    timestamp: "2024-03-08 11:00 AM",
    ipAddress: "192.168.1.100",
    status: "safe",
  },
];

export default function SecurityPage() {
  const [selectedEvent, setSelectedEvent] = useState<SecurityEvent | null>(
    null,
  );

  const getStatusColor = (status: string) => {
    const colors = {
      safe: { badge: "bg-[#16A34A]/10 text-[#16A34A]", icon: "text-[#16A34A]" },
      suspicious: {
        badge: "bg-yellow-100 text-yellow-700",
        icon: "text-yellow-700",
      },
      blocked: {
        badge: "bg-[#DC2626]/10 text-[#DC2626]",
        icon: "text-[#DC2626]",
      },
    };
    return colors[status as keyof typeof colors];
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      login: "Login",
      failed_login: "Failed Login",
      password_change: "Password Change",
      permission_change: "Permission Change",
    };
    return labels[type as keyof typeof labels];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldAlert size={32} className="text-[#DC2626]" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Security Management
              </h2>
              <p className="text-gray-600 mt-1">
                Monitor platform security and access logs
              </p>
            </div>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-[#1E3A8A] text-white px-4 py-2 rounded-lg hover:bg-[#0F172A] transition-colors font-medium">
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {/* Security Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Security Status</h3>
            <Lock className="text-[#16A34A]" size={24} />
          </div>
          <p className="text-3xl font-bold text-[#16A34A]">Secure</p>
          <p className="text-sm text-gray-600 mt-2">
            No active threats detected
          </p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">
              Suspicious Activities
            </h3>
            <AlertTriangle className="text-yellow-700" size={24} />
          </div>
          <p className="text-3xl font-bold text-yellow-700">1</p>
          <p className="text-sm text-gray-600 mt-2">Requires attention</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Blocked Attempts</h3>
            <ShieldAlert className="text-[#DC2626]" size={24} />
          </div>
          <p className="text-3xl font-bold text-[#DC2626]">12</p>
          <p className="text-sm text-gray-600 mt-2">This month</p>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Event List */}
        <div className="lg:col-span-1 bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">Recent Events</h3>
          </div>
          <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
            {securityEvents.map((event) => {
              const colors = getStatusColor(event.status);
              return (
                <button
                  key={event.id}
                  onClick={() => setSelectedEvent(event)}
                  className={`w-full text-left p-4 hover:bg-gray-50 transition-colors ${
                    selectedEvent?.id === event.id
                      ? "bg-blue-50 border-l-4 border-[#1E3A8A]"
                      : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {getTypeLabel(event.type)}
                      </p>
                      <p className="text-xs text-gray-600 mt-1 truncate">
                        {event.description}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        {event.timestamp}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium flex-shrink-0 ${colors.badge}`}
                    >
                      {event.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Event Details */}
        <div className="lg:col-span-2">
          {selectedEvent ? (
            <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Event Details
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-600 font-medium">Event ID</span>
                    <span className="text-gray-900 font-mono">
                      {selectedEvent.id}
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-600 font-medium">Type</span>
                    <span className="text-gray-900">
                      {getTypeLabel(selectedEvent.type)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-600 font-medium">
                      Description
                    </span>
                    <span className="text-gray-900">
                      {selectedEvent.description}
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-600 font-medium">Timestamp</span>
                    <span className="text-gray-900 font-mono">
                      {selectedEvent.timestamp}
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-600 font-medium">
                      IP Address
                    </span>
                    <span className="text-gray-900 font-mono">
                      {selectedEvent.ipAddress}
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-600 font-medium">Status</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedEvent.status).badge}`}
                    >
                      {selectedEvent.status.charAt(0).toUpperCase() +
                        selectedEvent.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                  <Eye size={16} />
                  View Details
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                  <Download size={16} />
                  Export Log
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <ShieldAlert size={48} className="text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">
                Select an event to view detailed information
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
