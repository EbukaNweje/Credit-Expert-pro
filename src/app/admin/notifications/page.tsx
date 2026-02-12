"use client";

import React, { useState } from "react";
import { Bell, Check, Trash2, Download } from "lucide-react";

interface AdminNotification {
  id: string;
  type: "alert" | "success" | "warning";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

const notificationsData: AdminNotification[] = [
  {
    id: "NOTIF001",
    type: "alert",
    title: "Security Alert",
    message: "Unusual login attempt detected from IP 203.0.113.42",
    timestamp: "2 hours ago",
    read: false,
  },
  {
    id: "NOTIF002",
    type: "success",
    title: "Backup Completed",
    message: "Database backup completed successfully at 02:00 AM",
    timestamp: "8 hours ago",
    read: false,
  },
  {
    id: "NOTIF003",
    type: "warning",
    title: "System Update Available",
    message: "New admin panel update v2.1.0 is available",
    timestamp: "1 day ago",
    read: true,
  },
  {
    id: "NOTIF004",
    type: "alert",
    title: "High Support Load",
    message: "15 support tickets awaiting response",
    timestamp: "1 day ago",
    read: true,
  },
  {
    id: "NOTIF005",
    type: "success",
    title: "New User Registration",
    message: "50 new users registered today",
    timestamp: "2 days ago",
    read: true,
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(notificationsData);

  const getTypeColor = (type: string) => {
    const colors = {
      alert: "bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]",
      success: "bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]",
      warning: "bg-yellow-100 text-yellow-800 border-yellow-300",
    };
    return colors[type as keyof typeof colors];
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      alert: "🚨",
      success: "✓",
      warning: "⚠",
    };
    return icons[type as keyof typeof icons];
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif,
      ),
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((notif) => ({ ...notif, read: true })));
  };

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((notif) => notif.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Bell size={32} className="text-[#1E3A8A]" />
              {unreadCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#DC2626] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Notifications
              </h2>
              <p className="text-gray-600 mt-1">System alerts and updates</p>
            </div>
          </div>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="flex items-center gap-2 px-4 py-2 bg-[#1E3A8A] text-white rounded-lg hover:bg-[#0F172A] transition-colors font-medium"
          >
            <Check size={18} />
            Mark All as Read
          </button>
        )}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`border rounded-lg p-4 transition-all ${
                notification.read
                  ? "bg-white border-gray-200"
                  : "bg-gray-50 border-gray-300"
              }`}
            >
              <div className="flex gap-4">
                {/* Type Badge */}
                <div
                  className={`p-3 rounded-lg h-fit font-bold text-lg ${getTypeColor(notification.type)}`}
                >
                  {getTypeIcon(notification.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {notification.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        {notification.timestamp}
                      </p>
                    </div>

                    {/* Unread Indicator */}
                    {!notification.read && (
                      <div className="w-2 h-2 bg-[#DC2626] rounded-full flex-shrink-0 mt-2"></div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {!notification.read && (
                    <button
                      onClick={() => handleMarkAsRead(notification.id)}
                      className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                      title="Mark as read"
                    >
                      <Check size={16} className="text-[#16A34A]" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(notification.id)}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={16} className="text-[#DC2626]" />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <Bell size={48} className="text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No notifications</p>
          </div>
        )}
      </div>

      {/* Archive Link */}
      <div className="text-center">
        <button className="text-[#1E3A8A] hover:text-[#0F172A] text-sm font-medium">
          View Notification Archive
        </button>
      </div>
    </div>
  );
}
