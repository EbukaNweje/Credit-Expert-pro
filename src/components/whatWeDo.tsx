"use client";
import React, { useState, useEffect } from "react";

const badges = [
  "SSL Secured",
  "BBB Accredited",
  "5-Star Rated",
  "Money-Back Guarantee",
  "FCRA Compliant",
];

const stats = [
  { value: "97%", label: "Success Rate" },
  { value: "100+", label: "Point Increase" },
  { value: "30", label: "Day Results" },
  { value: "1000+", label: "Happy Clients" },
];

const WhatWeDo: React.FC = () => {
  const [counts, setCounts] = useState({
    success: 0,
    increase: 0,
    days: 0,
    clients: 0,
  });

  useEffect(() => {
    const targets = { success: 97, increase: 100, days: 30, clients: 1000 };
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts({
        success: Math.floor(targets.success * progress),
        increase: Math.floor(targets.increase * progress),
        days: Math.floor(targets.days * progress),
        clients: Math.floor(targets.clients * progress),
      });

      if (currentStep >= steps) clearInterval(interval);
    }, stepDuration);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#1E3A8A]/10 to-[#f8fafc] py-16">
      <div
        className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#1E3A8A]/20 pointer-events-none blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -left-24 -bottom-24 w-80 h-80 rounded-full bg-[#16A34A]/20 pointer-events-none blur-3xl"
        aria-hidden
      />

      <article className="relative w-full bg-white rounded-2xl p-8 shadow-md border border-[#e6eef8]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Badges row */}
          <div className="flex flex-wrap items-center justify-between gap-6 py-6 bg-gradient-to-r from-white to-[#f8fafc]/50 w-full rounded-lg px-4">
            {badges.map((b) => (
              <div
                key={b}
                className="flex items-center gap-3 hover:scale-105 transition-transform"
              >
                <div
                  className="h-10 w-10 rounded-full flex items-center justify-center shadow-sm"
                  aria-hidden
                >
                  {/* SSL Secured (lock) */}
                  {b === "SSL Secured" && (
                    <div className="h-10 w-10 rounded-full bg-[#16A34A] flex items-center justify-center text-white">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden
                      >
                        <path
                          d="M17 8V7a5 5 0 10-10 0v1"
                          stroke="#fff"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <rect
                          x="5"
                          y="10"
                          width="14"
                          height="9"
                          rx="2"
                          stroke="#fff"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}

                  {/* BBB Accredited (shield + check) */}
                  {b === "BBB Accredited" && (
                    <div className="h-10 w-10 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden
                      >
                        <path
                          d="M12 2l7 3v5c0 5-4 9-7 10-3-1-7-5-7-10V5l7-3z"
                          stroke="#fff"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9.5 12.5l1.8 1.8L15 11"
                          stroke="#fff"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}

                  {/* 5-Star Rated (star) */}
                  {b === "5-Star Rated" && (
                    <div className="h-10 w-10 rounded-full bg-[#DC2626] flex items-center justify-center text-white">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden
                      >
                        <path
                          d="M12 17.3l6.18 3.9-1.64-7.03L21 9.24l-7.19-.62L12 2 10.19 8.62 3 9.24l4.46 4.93L5.82 21.2 12 17.3z"
                          fill="#fff"
                        />
                      </svg>
                    </div>
                  )}

                  {/* Money-Back Guarantee (refresh + dollar) */}
                  {b === "Money-Back Guarantee" && (
                    <div className="h-10 w-10 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden
                      >
                        <path
                          d="M21 12.1A9 9 0 1112 3v3"
                          stroke="#fff"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M12.5 8v1a2 2 0 01-1.5 1.9"
                          stroke="#fff"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M12 11.5a1.2 1.2 0 100 2.4"
                          stroke="#fff"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}

                  {/* FCRA Compliant (document/checkbox) */}
                  {b === "FCRA Compliant" && (
                    <div className="h-10 w-10 rounded-full bg-[#16A34A] flex items-center justify-center text-white">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden
                      >
                        <path
                          d="M9 13l2 2 4-4"
                          stroke="#fff"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M7 3h6l5 5v11a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z"
                          stroke="#fff"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="text-sm font-semibold text-[#0F172A]">{b}</div>
              </div>
            ))}
          </div>

          {/* Stats cards */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            <div
              key="success-rate"
              className="bg-gradient-to-br from-[#f8fafc] to-white rounded-xl p-8 shadow-md flex flex-col items-center border border-[#e6eef8] hover:border-[#1E3A8A]/20 hover:shadow-lg transition-all"
            >
              <div className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] bg-clip-text text-transparent">
                {counts.success}%
              </div>
              <div className="mt-4 text-sm font-semibold text-[#0F172A]/75 text-center">
                Success Rate
              </div>
            </div>

            <div
              key="point-increase"
              className="bg-gradient-to-br from-[#f8fafc] to-white rounded-xl p-8 shadow-md flex flex-col items-center border border-[#e6eef8] hover:border-[#1E3A8A]/20 hover:shadow-lg transition-all"
            >
              <div className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] bg-clip-text text-transparent">
                {counts.increase}+
              </div>
              <div className="mt-4 text-sm font-semibold text-[#0F172A]/75 text-center">
                Point Increase
              </div>
            </div>

            <div
              key="day-results"
              className="bg-gradient-to-br from-[#f8fafc] to-white rounded-xl p-8 shadow-md flex flex-col items-center border border-[#e6eef8] hover:border-[#1E3A8A]/20 hover:shadow-lg transition-all"
            >
              <div className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] bg-clip-text text-transparent">
                {counts.days}
              </div>
              <div className="mt-4 text-sm font-semibold text-[#0F172A]/75 text-center">
                Day Results
              </div>
            </div>

            <div
              key="happy-clients"
              className="bg-gradient-to-br from-[#f8fafc] to-white rounded-xl p-8 shadow-md flex flex-col items-center border border-[#e6eef8] hover:border-[#1E3A8A]/20 hover:shadow-lg transition-all"
            >
              <div className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] bg-clip-text text-transparent">
                {counts.clients}+
              </div>
              <div className="mt-4 text-sm font-semibold text-[#0F172A]/75 text-center">
                Happy Clients
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};

export default WhatWeDo;
