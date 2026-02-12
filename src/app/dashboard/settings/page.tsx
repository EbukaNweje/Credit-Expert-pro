import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

const SettingsPage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-[#0F172A]">Settings</h1>
          <p className="text-[#0F172A]/70 mt-2">
            Manage your account preferences and security
          </p>
        </div>

        {/* Account Settings */}
        <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
          <h2 className="text-xl font-bold text-[#0F172A] mb-6">
            Account Settings
          </h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                Full Name
              </label>
              <input
                type="text"
                defaultValue="John Doe"
                className="w-full px-4 py-3 border border-[#e6eef8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                Email Address
              </label>
              <input
                type="email"
                defaultValue="john@example.com"
                className="w-full px-4 py-3 border border-[#e6eef8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                defaultValue="(555) 123-4567"
                className="w-full px-4 py-3 border border-[#e6eef8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
            <button className="bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] hover:from-[#163468] hover:to-[#0a0e1a] text-white px-6 py-3 rounded-lg font-semibold transition-all">
              Save Changes
            </button>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
          <h2 className="text-xl font-bold text-[#0F172A] mb-6">Security</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-[#f8fafc] rounded-lg border border-[#e6eef8]">
              <div>
                <p className="font-semibold text-[#0F172A]">Password</p>
                <p className="text-sm text-[#0F172A]/60">
                  Last changed 3 months ago
                </p>
              </div>
              <button className="text-[#1E3A8A] hover:text-[#163468] font-medium underline">
                Change
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-[#f8fafc] rounded-lg border border-[#e6eef8]">
              <div>
                <p className="font-semibold text-[#0F172A]">
                  Two-Factor Authentication
                </p>
                <p className="text-sm text-[#0F172A]/60">Not enabled</p>
              </div>
              <button className="text-[#16A34A] hover:text-[#0a7e2d] font-medium underline">
                Enable
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-[#f8fafc] rounded-lg border border-[#e6eef8]">
              <div>
                <p className="font-semibold text-[#0F172A]">Active Sessions</p>
                <p className="text-sm text-[#0F172A]/60">1 device</p>
              </div>
              <button className="text-[#1E3A8A] hover:text-[#163468] font-medium underline">
                Manage
              </button>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-2xl shadow-md border border-[#e6eef8] p-6">
          <h2 className="text-xl font-bold text-[#0F172A] mb-6">
            Notifications
          </h2>
          <div className="space-y-4">
            {[
              "Email notifications for updates",
              "SMS alerts for important events",
              "Weekly progress reports",
              "New dispute letter submissions",
              "Payment reminders",
            ].map((notification, idx) => (
              <label
                key={idx}
                className="flex items-center gap-3 p-4 bg-[#f8fafc] rounded-lg border border-[#e6eef8] cursor-pointer hover:bg-[#f0f7ff]"
              >
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 accent-[#1E3A8A]"
                />
                <span className="text-[#0F172A] font-medium">
                  {notification}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-[#DC2626]/5 rounded-2xl shadow-md border border-[#DC2626]/20 p-6">
          <h2 className="text-xl font-bold text-[#DC2626] mb-4">Danger Zone</h2>
          <p className="text-[#0F172A]/70 mb-6">
            These actions cannot be undone.
          </p>
          <div className="space-y-3">
            <button className="w-full border-2 border-[#DC2626] text-[#DC2626] hover:bg-[#DC2626]/5 px-6 py-3 rounded-lg font-semibold transition-all">
              Deactivate Account
            </button>
            <button className="w-full border-2 border-[#DC2626] text-[#DC2626] hover:bg-[#DC2626]/5 px-6 py-3 rounded-lg font-semibold transition-all">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
