"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  FileText,
  BarChart3,
  Settings,
  HelpCircle,
  X,
  ShieldAlert,
  UserCheck,
  TrendingUp,
} from "lucide-react";

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      href: "/admin",
      badge: null,
    },
    {
      label: "Users",
      icon: Users,
      href: "/admin/users",
      badge: "24",
    },
    {
      label: "Verified Users",
      icon: UserCheck,
      href: "/admin/verified-users",
      badge: "18",
    },
    {
      label: "Credit Services",
      icon: TrendingUp,
      href: "/admin/services",
      badge: null,
    },
    {
      label: "Transactions",
      icon: CreditCard,
      href: "/admin/transactions",
      badge: "12",
    },
    {
      label: "Reports",
      icon: BarChart3,
      href: "/admin/reports",
      badge: null,
    },
    {
      label: "Documents",
      icon: FileText,
      href: "/admin/documents",
      badge: "5",
    },
    {
      label: "Security",
      icon: ShieldAlert,
      href: "/admin/security",
      badge: null,
    },
    {
      label: "Settings",
      icon: Settings,
      href: "/admin/settings",
      badge: null,
    },
    {
      label: "Support",
      icon: HelpCircle,
      href: "/admin/support",
      badge: null,
    },
  ];

  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-[#0F172A] to-[#1E3A8A] text-white transform transition-transform duration-200 md:translate-x-0 md:static z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close button for mobile */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:bg-white/10 rounded-lg md:hidden"
          aria-label="Close sidebar"
        >
          <X size={20} />
        </button>

        {/* Logo/Brand */}
        <div className="p-6 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">Credit Expert</h2>
          <p className="text-xs text-white/60 mt-1">Admin Portal</p>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-100px)]">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  active
                    ? "bg-white/20 text-white font-medium"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded-full ${
                      active
                        ? "bg-white/30 text-white"
                        : "bg-[#DC2626] text-white"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10 bg-black/20">
          <p className="text-xs text-white/50">v1.0.0</p>
          <p className="text-xs text-white/50">© 2024 Credit Expert</p>
        </div>
      </aside>
    </>
  );
}
