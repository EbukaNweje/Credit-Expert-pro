import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Link from "next/link";

const MyServicesPage: React.FC = () => {
  const services = [
    {
      id: 1,
      name: "Credit Sweep",
      status: "In Progress",
      startDate: "2024-02-01",
      progress: 65,
      details: "Negative items removal campaign",
    },
    {
      id: 2,
      name: "Debt Consolidation",
      status: "Active",
      startDate: "2024-01-15",
      progress: 100,
      details: "Single payment setup completed",
    },
    {
      id: 3,
      name: "Business Funding",
      status: "Active",
      startDate: "2024-02-10",
      progress: 85,
      details: "Capital acquisition assistance",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-[#0F172A]">My Services</h1>
          <p className="text-[#0F172A]/70 mt-2">
            Manage and track all your active services
          </p>
        </div>

        <div className="space-y-4">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    {service.name}
                  </h3>
                  <p className="text-[#0F172A]/70 text-sm mt-1">
                    {service.details}
                  </p>
                </div>
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    service.status === "In Progress"
                      ? "bg-[#1E3A8A]/10 text-[#1E3A8A]"
                      : "bg-[#16A34A]/10 text-[#16A34A]"
                  }`}
                >
                  {service.status}
                </span>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-[#0F172A]/70">Progress</p>
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {service.progress}%
                  </p>
                </div>
                <div className="h-2 bg-[#e6eef8] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#1E3A8A] to-[#16A34A] transition-all"
                    style={{ width: `${service.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-xs text-[#0F172A]/60">
                  Started: {service.startDate}
                </p>
                <button className="text-[#1E3A8A] hover:text-[#163468] font-medium text-sm underline">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] rounded-2xl shadow-md p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-2">
            Want to Add More Services?
          </h2>
          <p className="text-white/80 mb-6">
            Explore our comprehensive credit solutions and financial services.
          </p>
          <Link href="/services">
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-3 rounded-lg font-semibold transition-all">
              Browse All Services
            </button>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyServicesPage;
