"use client";

import React from "react";
import Link from "next/link";
import ProfileDropdown from "./ProfileDropdown";

interface DashboardHeaderProps {
  onMenuClick: () => void;
  sidebarOpen: boolean;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onMenuClick,
  sidebarOpen,
}) => {
  return (
    <header className="bg-white border-b border-[#e6eef8] px-6 py-4 flex items-center justify-between sticky top-0 z-40 shadow-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-[#f0f7ff] rounded-lg transition-colors text-[#0F172A]"
          aria-label="Toggle sidebar"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>

        <h1 className="text-2xl font-bold text-[#0F172A]">Dashboard</h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Notification bell */}
        <Link href="/dashboard/notifications">
          <button className="relative p-2 hover:bg-[#f0f7ff] rounded-lg transition-colors text-[#0F172A]">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            <span className="absolute top-1 right-1 h-2 w-2 bg-[#DC2626] rounded-full"></span>
          </button>
        </Link>

        {/* User menu dropdown */}
        <ProfileDropdown />
      </div>
    </header>
  );
};

export default DashboardHeader;
