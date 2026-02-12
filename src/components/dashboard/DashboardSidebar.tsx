"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface DashboardSidebarProps {
  isOpen: boolean;
}

const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ isOpen }) => {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: "📊" },
    { label: "My Services", href: "/dashboard/services", icon: "💼" },
    { label: "Credit Score", href: "/dashboard/credit-score", icon: "📈" },
    { label: "Documents", href: "/dashboard/documents", icon: "📄" },
    { label: "Payments", href: "/dashboard/payments", icon: "💳" },
    { label: "Support", href: "/dashboard/support", icon: "❓" },
    { label: "Settings", href: "/dashboard/settings", icon: "⚙️" },
  ];

  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-20"
      } bg-gradient-to-b from-[#0F172A] to-[#1E3A8A] text-white transition-all duration-300 flex flex-col border-r border-[#1E3A8A]/20`}
    >
      {/* Logo */}
      <div className="p-6 border-b border-[#1E3A8A]/20">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#16A34A] to-[#DC2626] flex items-center justify-center font-bold text-lg">
            C
          </div>
          {isOpen && <span className="font-bold text-lg">Credit Expert</span>}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-[#16A34A]/20 border-l-4 border-[#16A34A] text-[#16A34A]"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {isOpen && (
                  <span className="text-sm font-medium">{item.label}</span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* User profile */}
      <div className="p-6 border-t border-[#1E3A8A]/20">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#16A34A] flex items-center justify-center font-bold text-sm">
            JD
          </div>
          {isOpen && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">John Doe</p>
              <p className="text-xs text-white/50 truncate">john@example.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
