"use client";

import React, { useState } from "react";
import { Settings, Save, X } from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState({
    siteName: "Credit Expert Pro",
    siteUrl: "https://creditexpert.com",
    supportEmail: "support@creditexpert.com",
    maintenanceMode: false,
    emailNotifications: true,
    autoBackup: true,
    backupFrequency: "daily",
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleSettingChange = (key: string, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Settings saved successfully!");
    }, 1000);
  };

  const tabs = [
    { id: "general", label: "General Settings" },
    { id: "email", label: "Email Configuration" },
    { id: "backup", label: "Backup & Recovery" },
    { id: "api", label: "API Keys" },
    { id: "security", label: "Security Settings" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Settings size={32} className="text-[#1E3A8A]" />
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Admin Settings</h2>
          <p className="text-gray-600 mt-1">
            Configure system settings and preferences
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="flex flex-wrap border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-[#1E3A8A] text-[#1E3A8A]"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* General Settings Tab */}
          {activeTab === "general" && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Site Name
                </label>
                <input
                  type="text"
                  value={settings.siteName}
                  onChange={(e) =>
                    handleSettingChange("siteName", e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Site URL
                </label>
                <input
                  type="url"
                  value={settings.siteUrl}
                  onChange={(e) =>
                    handleSettingChange("siteUrl", e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Support Email
                </label>
                <input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) =>
                    handleSettingChange("supportEmail", e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.maintenanceMode}
                    onChange={(e) =>
                      handleSettingChange("maintenanceMode", e.target.checked)
                    }
                    className="w-4 h-4 text-[#1E3A8A] border-gray-300 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Enable Maintenance Mode
                  </span>
                </label>
                <p className="text-xs text-gray-500 mt-2 ml-6">
                  When enabled, the platform will be unavailable to regular
                  users
                </p>
              </div>
            </div>
          )}

          {/* Email Configuration Tab */}
          {activeTab === "email" && (
            <div className="space-y-6">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  Email notifications are currently <strong>enabled</strong>.
                  Users will receive system emails.
                </p>
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={(e) =>
                      handleSettingChange(
                        "emailNotifications",
                        e.target.checked,
                      )
                    }
                    className="w-4 h-4 text-[#1E3A8A] border-gray-300 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Enable Email Notifications
                  </span>
                </label>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-medium text-gray-900 mb-4">
                  Email Templates
                </h4>
                <div className="space-y-3">
                  {[
                    "Welcome Email",
                    "Password Reset",
                    "Verification Email",
                    "Notification Alert",
                  ].map((template) => (
                    <div
                      key={template}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <span className="text-sm text-gray-700">{template}</span>
                      <button className="text-[#1E3A8A] hover:text-[#0F172A] text-sm font-medium">
                        Edit
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Backup & Recovery Tab */}
          {activeTab === "backup" && (
            <div className="space-y-6">
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.autoBackup}
                    onChange={(e) =>
                      handleSettingChange("autoBackup", e.target.checked)
                    }
                    className="w-4 h-4 text-[#1E3A8A] border-gray-300 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Enable Automatic Backups
                  </span>
                </label>
              </div>

              {settings.autoBackup && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Backup Frequency
                  </label>
                  <select
                    value={settings.backupFrequency}
                    onChange={(e) =>
                      handleSettingChange("backupFrequency", e.target.value)
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                  >
                    <option value="hourly">Hourly</option>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
              )}

              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-medium text-gray-900 mb-4">
                  Recent Backups
                </h4>
                <div className="space-y-3">
                  {[
                    { date: "2024-03-10", time: "02:00 AM", size: "856 MB" },
                    { date: "2024-03-09", time: "02:00 AM", size: "832 MB" },
                    { date: "2024-03-08", time: "02:00 AM", size: "825 MB" },
                  ].map((backup, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="text-sm text-gray-700">
                        <p className="font-medium">
                          {backup.date} at {backup.time}
                        </p>
                        <p className="text-xs text-gray-500">{backup.size}</p>
                      </div>
                      <button className="text-[#1E3A8A] hover:text-[#0F172A] text-sm font-medium">
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* API Keys Tab */}
          {activeTab === "api" && (
            <div className="space-y-6">
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  Keep your API keys secret. Never share them in public or in
                  code repositories.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  "Production API Key",
                  "Development API Key",
                  "Testing API Key",
                ].map((keyName) => (
                  <div
                    key={keyName}
                    className="p-4 border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{keyName}</h4>
                      <button className="text-[#DC2626] hover:text-[#0F172A] text-sm font-medium">
                        Regenerate
                      </button>
                    </div>
                    <div className="bg-gray-50 p-3 rounded font-mono text-xs text-gray-600 break-all">
                      sk_live_abc123def456ghi789jkl012mno345pqr
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Settings Tab */}
          {activeTab === "security" && (
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <h4 className="font-medium text-gray-900">
                      Two-Factor Authentication
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Enforce 2FA for all admin accounts
                    </p>
                  </div>
                  <button className="px-4 py-2 bg-[#1E3A8A] text-white rounded-lg hover:bg-[#0F172A] font-medium text-sm">
                    Enable
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <h4 className="font-medium text-gray-900">IP Whitelist</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Restrict admin access to specific IP addresses
                    </p>
                  </div>
                  <button className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg font-medium text-sm">
                    Configure
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <h4 className="font-medium text-gray-900">
                      Session Timeout
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Automatically logout after 30 minutes of inactivity
                    </p>
                  </div>
                  <button className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg font-medium text-sm">
                    Adjust
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700">
          <X size={18} />
          Cancel
        </button>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-4 py-2 bg-[#1E3A8A] text-white rounded-lg hover:bg-[#0F172A] transition-colors font-medium disabled:opacity-50"
        >
          <Save size={18} />
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
