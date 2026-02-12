import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

const SupportPage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-[#0F172A]">Support</h1>
          <p className="text-[#0F172A]/70 mt-2">
            Get help from our support team
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact options */}
          <div className="lg:col-span-2 space-y-6">
            {/* Live Chat */}
            <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    Live Chat
                  </h3>
                  <p className="text-[#0F172A]/70 text-sm mt-1">
                    Chat with our support team in real-time
                  </p>
                </div>
                <span className="text-3xl">💬</span>
              </div>
              <p className="text-[#0F172A]/60 text-sm mb-4">
                Available: Mon-Fri 9 AM - 6 PM EST
              </p>
              <button className="bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] hover:from-[#163468] hover:to-[#0a0e1a] text-white px-6 py-2 rounded-lg font-semibold transition-all">
                Start Chat
              </button>
            </div>

            {/* Email Support */}
            <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    Email Support
                  </h3>
                  <p className="text-[#0F172A]/70 text-sm mt-1">
                    Send us an email and we'll respond within 24 hours
                  </p>
                </div>
                <span className="text-3xl">📧</span>
              </div>
              <p className="text-[#0F172A]/60 text-sm mb-4">
                support@creditexpert.com
              </p>
              <button className="border-2 border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A]/5 px-6 py-2 rounded-lg font-semibold transition-all">
                Send Email
              </button>
            </div>

            {/* Phone Support */}
            <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    Phone Support
                  </h3>
                  <p className="text-[#0F172A]/70 text-sm mt-1">
                    Call our support team directly
                  </p>
                </div>
                <span className="text-3xl">☎️</span>
              </div>
              <p className="text-[#0F172A]/60 text-sm mb-4">
                1-800-CREDIT-1 • Mon-Fri 8 AM - 8 PM
              </p>
              <button className="border-2 border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A]/5 px-6 py-2 rounded-lg font-semibold transition-all">
                Schedule Call
              </button>
            </div>
          </div>

          {/* FAQ Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
              <h3 className="text-lg font-bold text-[#0F172A] mb-4">
                Frequently Asked
              </h3>
              <div className="space-y-3">
                <button className="w-full text-left p-3 hover:bg-[#f8fafc] rounded-lg text-[#1E3A8A] hover:text-[#163468] font-medium text-sm transition-all">
                  → How long does credit repair take?
                </button>
                <button className="w-full text-left p-3 hover:bg-[#f8fafc] rounded-lg text-[#1E3A8A] hover:text-[#163468] font-medium text-sm transition-all">
                  → What can you remove from my report?
                </button>
                <button className="w-full text-left p-3 hover:bg-[#f8fafc] rounded-lg text-[#1E3A8A] hover:text-[#163468] font-medium text-sm transition-all">
                  → Do you offer a money-back guarantee?
                </button>
                <button className="w-full text-left p-3 hover:bg-[#f8fafc] rounded-lg text-[#1E3A8A] hover:text-[#163468] font-medium text-sm transition-all">
                  → How much do your services cost?
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1E3A8A] to-[#0F172A] rounded-2xl shadow-md p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Help Center</h3>
              <p className="text-white/80 text-sm mb-4">
                Browse our knowledge base and find answers to common questions.
              </p>
              <button className="w-full bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg font-semibold transition-all">
                Visit Help Center
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SupportPage;
