import React from "react";
import Link from "next/link";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              Credit Disputer Pro
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional credit repair solutions to help you achieve financial
              freedom and improve your credit score.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 hover:text-white transition"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-gray-400 hover:text-white transition"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/tradelines"
                  className="text-gray-400 hover:text-white transition"
                >
                  Tradelines
                </Link>
              </li>
              <li>
                <Link
                  href="/client-login"
                  className="text-gray-400 hover:text-white transition"
                >
                  Client Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#services"
                  className="text-gray-400 hover:text-white transition"
                >
                  Credit Sweep
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-gray-400 hover:text-white transition"
                >
                  Business Funding
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-gray-400 hover:text-white transition"
                >
                  Debt Consolidation
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-gray-400 hover:text-white transition"
                >
                  Credit Score Boost
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <div className="space-y-4 text-sm">
              <div>
                <div className="text-gray-400">Email:</div>
                <a
                  href="mailto:info@creditdisputerpro.com"
                  className="text-white hover:text-gray-300 transition"
                >
                  info@creditdisputerpro.com
                </a>
              </div>
              <div>
                <div className="text-gray-400">Phone:</div>
                <a
                  href="tel:+17372174039"
                  className="text-white hover:text-gray-300 transition"
                >
                  +17372174039
                </a>
              </div>
              <div>
                <div className="text-gray-400">Support Available 24/7</div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm">
          &copy; 2026 Credit Disputer Pro. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
