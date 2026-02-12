import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardStats from "@/components/dashboard/DashboardStats";
import RecentActivity from "@/components/dashboard/RecentActivity";
import CreditScoreChart from "@/components/dashboard/CreditScoreChart";

const DashboardPage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header Section */}
        <div>
          <h1 className="text-3xl font-bold text-[#0F172A]">
            Welcome Back, John!
          </h1>
          <p className="text-[#0F172A]/70 mt-2">
            Here's your credit repair progress at a glance
          </p>
        </div>

        {/* Stats */}
        <DashboardStats />

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column - Chart */}
          <div className="lg:col-span-2">
            <CreditScoreChart />
          </div>

          {/* Right column - Quick actions */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
              <h3 className="text-lg font-bold text-[#0F172A] mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] hover:from-[#163468] hover:to-[#0a0e1a] text-white px-4 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all">
                  View Credit Report
                </button>
                <button className="w-full border-2 border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A]/5 px-4 py-3 rounded-lg font-semibold transition-all">
                  Schedule Consultation
                </button>
                <button className="w-full border-2 border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A]/5 px-4 py-3 rounded-lg font-semibold transition-all">
                  Contact Support
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1E3A8A] to-[#0F172A] rounded-2xl shadow-md p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Need Help?</h3>
              <p className="text-white/80 text-sm mb-4">
                Our support team is available 24/7 to assist you with any
                questions.
              </p>
              <button className="w-full bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg font-semibold transition-all">
                Start Live Chat
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <RecentActivity />
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
