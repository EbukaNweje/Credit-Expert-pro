import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

const CreditScorePage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-[#0F172A]">
            Credit Score Details
          </h1>
          <p className="text-[#0F172A]/70 mt-2">
            Track your credit score progress and history
          </p>
        </div>

        {/* Score cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
            <p className="text-[#0F172A]/70 text-sm font-medium mb-2">
              Current Score
            </p>
            <p className="text-4xl font-bold text-[#16A34A]">720</p>
            <p className="text-[#16A34A] text-sm mt-2">Good</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
            <p className="text-[#0F172A]/70 text-sm font-medium mb-2">
              Previous Score
            </p>
            <p className="text-4xl font-bold text-[#0F172A]">680</p>
            <p className="text-[#1E3A8A] text-sm mt-2">+40 points</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
            <p className="text-[#0F172A]/70 text-sm font-medium mb-2">
              Starting Score
            </p>
            <p className="text-4xl font-bold text-[#DC2626]">580</p>
            <p className="text-[#16A34A] text-sm mt-2">+140 total</p>
          </div>
        </div>

        {/* Score factors */}
        <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
          <h2 className="text-xl font-bold text-[#0F172A] mb-6">
            Score Factors
          </h2>
          <div className="space-y-4">
            {[
              { label: "Payment History", percentage: 35, score: "Good" },
              {
                label: "Credit Utilization",
                percentage: 30,
                score: "Excellent",
              },
              { label: "Length of History", percentage: 15, score: "Good" },
              { label: "Credit Mix", percentage: 10, score: "Fair" },
              { label: "New Inquiries", percentage: 10, score: "Good" },
            ].map((factor, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-[#0F172A]">{factor.label}</p>
                  <span className="text-sm text-[#0F172A]/60">
                    {factor.percentage}% • {factor.score}
                  </span>
                </div>
                <div className="h-2 bg-[#e6eef8] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#1E3A8A] to-[#16A34A]"
                    style={{ width: `${factor.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Download report */}
        <div className="bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] rounded-2xl shadow-md p-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Full Credit Report
              </h2>
              <p className="text-white/80">
                Get your detailed credit report with all accounts and inquiries
              </p>
            </div>
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-3 rounded-lg font-semibold transition-all">
              Download Report
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CreditScorePage;
