import React from "react";
import Link from "next/link";

const features = [
  { title: "Credit Score Boost", desc: "Average improvement of 100+ points" },
  { title: "Business Funding", desc: "Access to capital for your business" },
  { title: "Credit Sweep", desc: "Remove negative items from your report" },
  {
    title: "Debt Consolidation",
    desc: "Simplify your payments & reduce interest",
  },
];

const Hero: React.FC = () => {
  return (
    <section
      className="relative overflow-hidden text-white"
      style={{
        backgroundImage: `url('https://i.pinimg.com/736x/61/74/a2/6174a293de0e4a6b812e559dc56d5256.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-l from-[#0F172A]/90 to-[#1E3A8A]/85 pointer-events-none"></div>

      {/* Decorative shapes */}
      <div
        className="absolute -left-20 -top-20 w-64 h-64 rounded-full bg-[#1E3A8A] opacity-20 blur-3xl pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute right-0 -bottom-24 w-96 h-96 rounded-full bg-[#16A34A] opacity-20 blur-3xl pointer-events-none"
        aria-hidden
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left column */}
          <div className="lg:col-span-7">
            <div className="inline-block mb-6">
              <span className="inline-block bg-white/10 text-white border border-white/20 px-4 py-2 rounded-full text-sm font-semibold">
                Trusted by clients nationwide
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Rebuild Your <span className="text-[#16A34A]">Credit</span> &
              <br /> Secure Your{" "}
              <span className="text-[#DC2626]">Financial Future</span>
            </h1>

            <p className="mt-6 text-white/80 max-w-2xl text-lg">
              Professional credit repair and business funding solutions tailored
              to help you increase scores, access capital, and regain financial
              control.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:space-x-4 gap-4">
              <Link href="/login" className="inline-block">
                <button className="inline-flex items-center bg-[#1E3A8A] hover:bg-[#163468] text-white px-6 py-3 rounded-lg shadow-lg transition-colors">
                  Get Started
                </button>
              </Link>

              <Link href="#tradelines" className="inline-block">
                <button className="inline-flex items-center border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
                  Tradelines Explained
                </button>
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
              {features.slice(0, 4).map((f) => (
                <div key={f.title} className="flex items-start gap-3">
                  <div className="shrink-0 h-10 w-10 rounded-lg bg-[#1E3A8A] flex items-center justify-center text-white shadow-sm">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="#fff"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white font-semibold">{f.title}</div>
                    <div className="text-white/75 text-sm">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -top-6 right-6">
                <span className="inline-block bg-[#DC2626]/10 text-[#DC2626] px-3 py-1 rounded-full text-sm font-semibold border border-[#DC2626]/20 shadow-sm">
                  BBB Accredited
                </span>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#e6eef8]">
                <div className="mb-4">
                  <div className="text-sm font-semibold text-[#0F172A]">
                    Quick Services
                  </div>
                  <div className="text-xs text-[#0F172A]/60">
                    Choose a service to get started
                  </div>
                </div>

                <ul className="space-y-4">
                  {features.map((f) => (
                    <li key={f.title} className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center font-semibold">
                        ✓
                      </div>

                      <div>
                        <div className="text-[#0F172A] font-medium">
                          {f.title}
                        </div>
                        <div className="text-[#0F172A]/60 text-sm">
                          {f.desc}
                        </div>
                      </div>

                      <div className="ml-auto">
                        <Link href="/contact">
                          <button className="text-sm bg-[#DC2626] text-white px-4 py-2 rounded-md hover:bg-[#b92121] transition-colors">
                            Purchase
                          </button>
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 text-center">
                  <Link
                    href="/contact"
                    className="text-sm text-[#1E3A8A] font-medium underline"
                  >
                    Need help? Contact us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
