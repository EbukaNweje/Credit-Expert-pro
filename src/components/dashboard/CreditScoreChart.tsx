"use client";

import React from "react";

const CreditScoreChart: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
      <h2 className="text-xl font-bold text-[#0F172A] mb-6">
        Credit Score Progression
      </h2>

      <div className="space-y-6">
        {/* Chart placeholder */}
        <div className="h-64 bg-gradient-to-b from-[#1E3A8A]/5 to-transparent rounded-lg flex items-center justify-center border-2 border-dashed border-[#1E3A8A]/20">
          <svg
            className="w-32 h-32 text-[#1E3A8A]/30"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-[#0F172A]/70">Starting Score</p>
            <p className="text-2xl font-bold text-[#0F172A]">580</p>
          </div>
          <div>
            <p className="text-sm text-[#0F172A]/70">Current Score</p>
            <p className="text-2xl font-bold text-[#16A34A]">720</p>
          </div>
          <div>
            <p className="text-sm text-[#0F172A]/70">Improvement</p>
            <p className="text-2xl font-bold text-[#1E3A8A]">+140</p>
          </div>
          <div>
            <p className="text-sm text-[#0F172A]/70">Days Active</p>
            <p className="text-2xl font-bold text-[#0F172A]">90</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditScoreChart;
