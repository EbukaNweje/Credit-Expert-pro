"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const ProfileDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    // Clear all session data
    localStorage.removeItem("adminAuth");
    localStorage.removeItem("userSession");

    // Redirect to login
    router.push("/");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 pl-6 border-l border-[#e6eef8] hover:bg-[#f8fafc] px-3 py-2 rounded-lg transition-colors"
      >
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#16A34A] flex items-center justify-center font-bold text-white text-sm">
          JD
        </div>
        <div className="flex-1 hidden sm:block">
          <p className="text-sm font-medium text-[#0F172A]">John Doe</p>
          <p className="text-xs text-[#0F172A]/60">Active</p>
        </div>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-[#e6eef8] py-2 z-50">
          {/* Profile section */}
          <div className="px-4 py-3 border-b border-[#e6eef8]">
            <p className="text-sm font-semibold text-[#0F172A]">John Doe</p>
            <p className="text-xs text-[#0F172A]/60">john@example.com</p>
          </div>

          {/* Menu items */}
          <Link href="/dashboard/settings">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-[#0F172A] hover:bg-[#f8fafc] transition-colors text-sm font-medium">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="1"></circle>
                <path d="M12 1v6m0 6v6"></path>
                <path d="M4.22 4.22l4.24 4.24m5.08 5.08l4.24 4.24M1 12h6m6 0h6M4.22 19.78l4.24-4.24m5.08-5.08l4.24-4.24"></path>
              </svg>
              Settings
            </button>
          </Link>

          <Link href="/dashboard/support">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-[#0F172A] hover:bg-[#f8fafc] transition-colors text-sm font-medium">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              Help & Support
            </button>
          </Link>

          <div className="px-4 py-3 border-t border-[#e6eef8]">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-[#DC2626] hover:bg-[#DC2626]/5 rounded-lg transition-colors text-sm font-medium"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
