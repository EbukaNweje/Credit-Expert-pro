import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

const NotificationsPage: React.FC = () => {
  const notifications = [
    {
      id: 1,
      title: "Credit Sweep Completed",
      message:
        "Your credit sweep service for February has been completed successfully",
      timestamp: "2 hours ago",
      read: false,
      type: "success",
    },
    {
      id: 2,
      title: "Payment Confirmed",
      message: "Your monthly service payment of $299.00 has been processed",
      timestamp: "1 day ago",
      read: false,
      type: "success",
    },
    {
      id: 3,
      title: "Negative Item Removed",
      message:
        "Late payment from January 2021 has been successfully removed from your credit report",
      timestamp: "3 days ago",
      read: true,
      type: "success",
    },
    {
      id: 4,
      title: "Credit Report Updated",
      message:
        "Your credit report has been updated with the latest information from credit bureaus",
      timestamp: "5 days ago",
      read: true,
      type: "info",
    },
    {
      id: 5,
      title: "Action Required",
      message: "Please review and confirm your recent dispute request",
      timestamp: "7 days ago",
      read: true,
      type: "warning",
    },
    {
      id: 6,
      title: "Service Renewal",
      message: "Your Credit Sweep service will renew on March 1, 2024",
      timestamp: "10 days ago",
      read: true,
      type: "info",
    },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return "✓";
      case "warning":
        return "⚠";
      default:
        return "ℹ";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "success":
        return "bg-[#16A34A]/10 text-[#16A34A]";
      case "warning":
        return "bg-[#DC2626]/10 text-[#DC2626]";
      default:
        return "bg-[#1E3A8A]/10 text-[#1E3A8A]";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#0F172A]">Notifications</h1>
            <p className="text-[#0F172A]/70 mt-2">
              Stay updated on your credit repair progress
            </p>
          </div>
          {unreadCount > 0 && (
            <div className="flex items-center gap-4">
              <span className="px-4 py-2 bg-[#DC2626]/10 text-[#DC2626] rounded-full font-semibold">
                {unreadCount} Unread
              </span>
              <button className="text-[#1E3A8A] hover:text-[#163468] font-medium underline text-sm">
                Mark all as read
              </button>
            </div>
          )}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white rounded-xl shadow-sm border-l-4 p-6 hover:shadow-md transition-all ${
                !notification.read
                  ? "border-l-[#DC2626] bg-[#DC2626]/2"
                  : "border-l-[#e6eef8]"
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className={`h-12 w-12 rounded-lg flex items-center justify-center text-lg font-bold shrink-0 ${getTypeColor(
                    notification.type,
                  )}`}
                >
                  {getIcon(notification.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3
                        className={`font-semibold text-[#0F172A] ${
                          !notification.read ? "text-lg" : ""
                        }`}
                      >
                        {notification.title}
                      </h3>
                      <p className="text-[#0F172A]/70 text-sm mt-1">
                        {notification.message}
                      </p>
                    </div>
                    {!notification.read && (
                      <div className="h-3 w-3 rounded-full bg-[#DC2626] shrink-0 mt-1"></div>
                    )}
                  </div>

                  <p className="text-xs text-[#0F172A]/50 mt-3">
                    {notification.timestamp}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state example */}
        <div className="text-center py-12">
          <p className="text-[#0F172A]/60">
            You're all caught up! Check back later for updates.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default NotificationsPage;
