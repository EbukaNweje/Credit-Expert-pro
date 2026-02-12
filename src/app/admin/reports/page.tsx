"use client";

import React, { useState } from "react";
import { BarChart3, Download, Plus, Filter } from "lucide-react";

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState("monthly");

  const reports = [
    {
      id: "monthly",
      name: "Monthly Report",
      description: "Complete monthly analytics and performance metrics",
      date: "March 2024",
      status: "Ready",
    },
    {
      id: "quarterly",
      name: "Quarterly Report",
      description: "Q1 2024 comprehensive business review",
      date: "Q1 2024",
      status: "Ready",
    },
    {
      id: "user-analytics",
      name: "User Analytics",
      description: "Detailed user behavior and engagement metrics",
      date: "Updated Today",
      status: "Live",
    },
    {
      id: "revenue-analysis",
      name: "Revenue Analysis",
      description: "Revenue trends, forecasting, and breakdown",
      date: "Updated Today",
      status: "Live",
    },
    {
      id: "service-performance",
      name: "Service Performance",
      description: "Individual service metrics and ROI analysis",
      date: "Updated Today",
      status: "Live",
    },
    {
      id: "customer-satisfaction",
      name: "Customer Satisfaction",
      description: "NPS, feedback, and satisfaction scores",
      date: "Updated Yesterday",
      status: "Ready",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 size={32} className="text-[#1E3A8A]" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Reports & Analytics
              </h2>
              <p className="text-gray-600 mt-1">
                Generate and download business reports
              </p>
            </div>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-[#1E3A8A] text-white px-4 py-2 rounded-lg hover:bg-[#0F172A] transition-colors font-medium">
          <Plus size={18} />
          Generate Report
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700">
            <Filter size={18} />
            Filters
          </button>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]">
            <option>All Reports</option>
            <option>Monthly</option>
            <option>Quarterly</option>
            <option>Annual</option>
          </select>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-white rounded-lg border border-gray-200 p-6 hover:border-gray-300 transition-all cursor-pointer"
            onClick={() => setSelectedReport(report.id)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">
                  {report.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {report.description}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  report.status === "Live"
                    ? "bg-[#16A34A]/10 text-[#16A34A]"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {report.status}
              </span>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <span className="text-sm text-gray-500">{report.date}</span>
              <button className="flex items-center gap-2 text-[#1E3A8A] hover:text-[#0F172A] font-medium text-sm">
                <Download size={16} />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Report Preview */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          Report Preview
        </h3>
        <div className="h-96 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center">
          <div className="text-center">
            <BarChart3 size={48} className="text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">
              Select a report to preview detailed analytics and metrics
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
