import React from "react";

const Contact: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-[#1E3A8A]">
          Get In Touch{" "}
          <span className="text-[color:var(--color-slate-700)]">💬</span>
        </h2>
        <p className="mt-3 text-[color:var(--color-slate-500)]">
          Have questions or need assistance? We're here to help!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Contact Information */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
          <p className="text-gray-500 mb-6">
            Fill out the form and our team will get back to you within 24 hours.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-gray-50 rounded-lg p-4">
              <div className="w-12 h-12 flex items-center justify-center bg-[#1E3A8A] hover:bg-[#163468] rounded-lg text-white">
                ✉️
              </div>
              <div>
                <div className="font-medium">Email</div>
                <div className="text-sm text-gray-500">
                  info@creditdisputerpro.com
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-gray-50 rounded-lg p-4">
              <div className="w-12 h-12 flex items-center justify-center bg-[#1E3A8A] hover:bg-[#163468] rounded-lg text-white">
                📞
              </div>
              <div>
                <div className="font-medium">Phone</div>
                <div className="text-sm text-gray-500">+1 737-217-4039</div>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-gray-50 rounded-lg p-4">
              <div className="w-12 h-12 flex items-center justify-center bg-[#1E3A8A] hover:bg-[#163468] rounded-lg text-white">
                📍
              </div>
              <div>
                <div className="font-medium">Location</div>
                <div className="text-sm text-gray-500">
                  New York, United States
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-gray-50 rounded-lg p-4">
              <div className="w-12 h-12 flex items-center justify-center bg-[#1E3A8A] hover:bg-[#163468] rounded-lg text-white">
                🕘
              </div>
              <div>
                <div className="font-medium">Business Hours</div>
                <div className="text-sm text-gray-500">
                  Mon - Fri: 9:00 AM - 6:00 PM
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Message Form */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <h3 className="text-2xl font-semibold mb-6">Send us a Message</h3>

          <form className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col">
                <span className="text-sm font-medium text-gray-700">
                  Full Name <span className="text-red-500">*</span>
                </span>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[color:var(--color-gray-300)]"
                />
              </label>

              <label className="flex flex-col">
                <span className="text-sm font-medium text-gray-700">
                  Email Address <span className="text-red-500">*</span>
                </span>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[color:var(--color-gray-300)]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col">
                <span className="text-sm font-medium text-gray-700">
                  Phone Number
                </span>
                <input
                  type="tel"
                  placeholder="+1 123 456 7890"
                  className="mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[color:var(--color-gray-300)]"
                />
              </label>

              <label className="flex flex-col">
                <span className="text-sm font-medium text-gray-700">
                  Subject <span className="text-red-500">*</span>
                </span>
                <input
                  type="text"
                  placeholder="How can we help?"
                  className="mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[color:var(--color-gray-300)]"
                />
              </label>
            </div>

            <label className="flex flex-col">
              <span className="text-sm font-medium text-gray-700">
                Message <span className="text-red-500">*</span>
              </span>
              <textarea
                placeholder="Tell us more about your inquiry..."
                rows={6}
                className="mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[color:var(--color-gray-300)]"
              ></textarea>
            </label>

            <div className="pt-3">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1E3A8A] hover:bg-[#163468] text-white rounded-lg shadow"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
