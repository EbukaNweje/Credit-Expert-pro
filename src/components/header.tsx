"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Tradelines", href: "/#tradelines" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <header className="bg-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative flex items-center justify-between h-20">
          {/* Left: Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3">
              {/* Use an image from /public/creditexpert.png. If it fails to load we show a text fallback. */}
              {/** Place your logo at: public/creditexpert.png **/}
              {!imgError ? (
                <Image
                  src="/creditexpert.jpg"
                  alt="Credit Expert Pro"
                  width={240}
                  height={80}
                  className="h-12 sm:h-14 md:h-10 w-auto"
                  onError={() => setImgError(true)}
                  priority
                />
              ) : (
                <div className="text-slate-900 font-bold text-lg sm:text-xl md:text-2xl">
                  Credit Expert Pro
                </div>
              )}
            </Link>
          </div>

          {/* Center: Nav */}
          <nav className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-slate-600 hover:text-slate-900 transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: Utilities */}
          <div className="flex items-center space-x-4">
            <Link
              href="/login"
              className="text-slate-600 hover:text-slate-900 transition hidden sm:inline-block"
            >
              Login
            </Link>

            <Link
              href="/contact"
              className="hidden md:inline-block h-13 w-48 bg-amber-700 rounded-lg shadow-md overflow-hidden"
            >
              <span className="bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white h-full flex w-full items-center justify-center transition-all">
                Free Consultation
              </span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen((s) => !s)}
              className="ml-1 p-2 rounded-md text-slate-700 hover:bg-slate-100 md:hidden"
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {open && (
          <div className="md:hidden mt-2 border-t bg-white shadow-sm">
            <div className="py-3 px-4 flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-slate-700 hover:bg-slate-50 rounded"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="/login"
                className="px-3 py-2 text-slate-700 hover:bg-slate-50 rounded"
              >
                Login
              </Link>

              <Link href="/contact" className="px-3 py-2">
                <span className="block bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white text-center px-4 py-2 rounded">
                  Free Consultation
                </span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
