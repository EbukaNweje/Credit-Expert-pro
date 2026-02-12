import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

const PaymentsPage: React.FC = () => {
  const payments = [
    {
      id: 1,
      date: "2024-02-01",
      amount: "$299",
      service: "Credit Sweep",
      status: "Completed",
    },
    {
      id: 2,
      date: "2024-01-01",
      amount: "$299",
      service: "Credit Sweep",
      status: "Completed",
    },
    {
      id: 3,
      date: "2023-12-01",
      amount: "$299",
      service: "Credit Sweep",
      status: "Completed",
    },
    {
      id: 4,
      date: "2023-11-01",
      amount: "$299",
      service: "Credit Sweep",
      status: "Completed",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-[#0F172A]">Payment History</h1>
          <p className="text-[#0F172A]/70 mt-2">
            Manage and view all your payments
          </p>
        </div>

        {/* Payment summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
            <p className="text-[#0F172A]/70 text-sm font-medium mb-2">
              Next Payment Due
            </p>
            <p className="text-3xl font-bold text-[#0F172A]">March 1</p>
            <p className="text-[#1E3A8A] text-sm mt-2">18 days remaining</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
            <p className="text-[#0F172A]/70 text-sm font-medium mb-2">
              Monthly Amount
            </p>
            <p className="text-3xl font-bold text-[#0F172A]">$299</p>
            <p className="text-[#0F172A]/60 text-sm mt-2">Recurring payment</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
            <p className="text-[#0F172A]/70 text-sm font-medium mb-2">
              Total Paid
            </p>
            <p className="text-3xl font-bold text-[#16A34A]">$1,196</p>
            <p className="text-[#0F172A]/60 text-sm mt-2">4 payments</p>
          </div>
        </div>

        {/* Payment table */}
        <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e6eef8]">
            <h2 className="text-xl font-bold text-[#0F172A]">
              Payment History
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e6eef8] bg-[#f8fafc]">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Service
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">
                    Receipt
                  </th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr
                    key={payment.id}
                    className="border-b border-[#e6eef8] hover:bg-[#f8fafc]"
                  >
                    <td className="px-6 py-4 text-[#0F172A]">{payment.date}</td>
                    <td className="px-6 py-4 text-[#0F172A]">
                      {payment.service}
                    </td>
                    <td className="px-6 py-4 text-[#0F172A] font-semibold">
                      {payment.amount}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-[#16A34A]/10 text-[#16A34A] rounded-full text-xs font-medium">
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-[#1E3A8A] hover:text-[#163468] text-sm font-medium underline">
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Update payment method */}
        <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
          <h2 className="text-xl font-bold text-[#0F172A] mb-4">
            Payment Method
          </h2>
          <div className="flex items-center justify-between p-4 bg-[#f8fafc] rounded-lg border border-[#e6eef8]">
            <div>
              <p className="font-semibold text-[#0F172A]">
                Visa ending in 4242
              </p>
              <p className="text-sm text-[#0F172A]/60">Expires 12/25</p>
            </div>
            <button className="text-[#1E3A8A] hover:text-[#163468] font-medium underline">
              Change
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PaymentsPage;
