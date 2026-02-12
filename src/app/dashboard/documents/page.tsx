import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

const DocumentsPage: React.FC = () => {
  const documents = [
    {
      id: 1,
      name: "Credit Repair Agreement",
      date: "2024-02-01",
      type: "PDF",
      size: "245 KB",
    },
    {
      id: 2,
      name: "Monthly Report - January",
      date: "2024-02-05",
      type: "PDF",
      size: "512 KB",
    },
    {
      id: 3,
      name: "Payment Invoice #001",
      date: "2024-02-01",
      type: "PDF",
      size: "125 KB",
    },
    {
      id: 4,
      name: "Dispute Letters Archive",
      date: "2024-02-10",
      type: "ZIP",
      size: "1.2 MB",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-[#0F172A]">Documents</h1>
          <p className="text-[#0F172A]/70 mt-2">
            Access and download all your account documents
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6 hover:shadow-lg transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">📄</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#0F172A]">{doc.name}</h3>
                  <p className="text-sm text-[#0F172A]/60 mt-1">{doc.date}</p>
                  <p className="text-xs text-[#0F172A]/50 mt-1">
                    {doc.type} • {doc.size}
                  </p>
                </div>
              </div>
              <button className="w-full mt-4 bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] hover:from-[#163468] hover:to-[#0a0e1a] text-white py-2 rounded-lg text-sm font-semibold transition-all">
                Download
              </button>
            </div>
          ))}
        </div>

        {/* Upload section */}
        <div className="bg-white rounded-2xl shadow-md border-2 border-dashed border-[#1E3A8A]/20 p-8">
          <div className="text-center">
            <div className="text-5xl mb-4">📁</div>
            <h2 className="text-xl font-bold text-[#0F172A] mb-2">
              Upload Documents
            </h2>
            <p className="text-[#0F172A]/70 mb-6">
              Drag and drop your documents here or click to browse
            </p>
            <button className="bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] hover:from-[#163468] hover:to-[#0a0e1a] text-white px-8 py-3 rounded-lg font-semibold transition-all">
              Choose Files
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DocumentsPage;
