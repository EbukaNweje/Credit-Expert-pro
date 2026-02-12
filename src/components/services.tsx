import React from "react";
import Link from "next/link";

const serviceList = [
  {
    title: "Credit Sweep",
    desc: "Our comprehensive credit sweep service identifies and challenges inaccurate, unverifiable, or unfair items on your credit report.",
    who: "Individuals with negative items on their credit report such as late payments, collections, charge-offs, or inquiries.",
    expects: [
      "Thorough credit report analysis",
      "Strategic dispute letters",
      "Removal of negative items",
      "Score improvement in 30–60 days",
    ],
    cta: "Free Consultation",
  },
  {
    title: "Business Funding",
    desc: "Access the capital your business needs to grow with our specialized business funding solutions.",
    who: "Small business owners, entrepreneurs, and startups looking to expand operations or manage cash flow.",
    expects: [
      "Business credit building",
      "SBA loan assistance",
      "Equipment financing",
      "Funding within 7–10 days",
    ],
    cta: "Free Consultation",
  },
  {
    title: "Debt Consolidation",
    desc: "Simplify your finances by combining multiple debts into a single payment with a lower interest rate.",
    who: "Individuals struggling with multiple debt payments, high interest rates, or looking to simplify their finances.",
    expects: [
      "Lower interest rates",
      "Single monthly payment",
      "Reduced monthly payments",
      "Faster debt payoff",
    ],
    cta: "Free Consultation",
  },
  {
    title: "Credit Approvals",
    desc: "Fast pre-approvals with no impact to your score — see your options in minutes.",
    who: "Anyone ready to apply for a loan, line of credit, or financing without the guesswork.",
    expects: [
      "Instant pre-approval decision",
      "Soft credit pull (no score impact)",
      "Personalized loan offers",
      "Same-day funding available",
    ],
    cta: "Start Pre-Approval",
  },
];

const Services: React.FC = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-20 text-[#0F172A]"
      style={{
        backgroundImage: `url('https://i.pinimg.com/1200x/aa/fa/60/aafa6024e986f2491da6db1b2ecb8a05.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/80 to-white/75 pointer-events-none"></div>

      <div
        className="absolute -left-40 top-0 w-80 h-80 rounded-full bg-[#16A34A]/8 pointer-events-none blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -right-40 -bottom-20 w-96 h-96 rounded-full bg-[#1E3A8A]/8 pointer-events-none blur-3xl"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-sm text-[#DC2626] font-semibold tracking-widest uppercase">
            OUR SERVICES
          </h3>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A]">
            Comprehensive Credit Solutions
          </h2>
          <p className="mt-4 text-[#0F172A]/70 max-w-2xl mx-auto text-lg">
            We offer expert services designed to improve your credit score,
            secure business funding, and help you achieve financial freedom.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceList.map((s) => (
            <article
              key={s.title}
              className="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-md border border-[#e6eef8] overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:border-[#1E3A8A]/20 hover:-translate-y-2"
            >
              {/* top accent stripe */}
              <div className="h-1 bg-gradient-to-r from-[#1E3A8A] to-[#DC2626]" />

              <div className="p-8 flex-1 flex flex-col">
                <div
                  className="h-12 w-12 rounded-lg flex items-center justify-center mb-6"
                  aria-hidden
                >
                  {s.title === "Credit Sweep" && (
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#1E3A8A] to-[#0F172A] flex items-center justify-center text-white">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M21 11.5v2a3 3 0 01-3 3h-1l-3 4-2-4H7a3 3 0 01-3-3v-2"
                          stroke="#fff"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M14 7l-4 4"
                          stroke="#fff"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}

                  {s.title === "Business Funding" && (
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#16A34A] to-[#0F172A] flex items-center justify-center text-white">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M3 7h18v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"
                          stroke="#fff"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M7 7V5a2 2 0 012-2h6a2 2 0 012 2v2"
                          stroke="#fff"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}

                  {s.title === "Debt Consolidation" && (
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#DC2626] to-[#0F172A] flex items-center justify-center text-white">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M3 6h18M7 6v14M17 6v14"
                          stroke="#fff"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10 10h4"
                          stroke="#fff"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}

                  {s.title === "Credit Approvals" && (
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#16A34A] to-[#0F172A] flex items-center justify-center text-white">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 2l7 3v6a7 7 0 11-14 0V5l7-3z"
                          stroke="#fff"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9 12l2 2 4-4"
                          stroke="#fff"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-[#0F172A] mb-4">
                  {s.title}
                </h3>
                <p className="text-sm text-[#0F172A]/70 mb-6 leading-relaxed">
                  {s.desc}
                </p>

                <div className="text-xs text-[#1E3A8A] font-semibold uppercase tracking-wider mb-2">
                  Who it&apos;s for:
                </div>
                <p className="text-sm text-[#0F172A]/70 mb-6">{s.who}</p>

                <div className="text-xs text-[#16A34A] font-semibold uppercase tracking-wider mb-3">
                  What to expect:
                </div>
                <ul className="mb-6 space-y-2 text-sm text-[#0F172A]/70">
                  {s.expects.map((e) => (
                    <li key={e} className="flex items-start gap-3">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="mt-1 text-[#16A34A] shrink-0"
                      >
                        <path
                          d="M20 6L9 17l-5-5"
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center w-full bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] hover:from-[#163468] hover:to-[#0a0e1a] text-white px-4 py-3 rounded-lg transition-all duration-300 font-semibold shadow-sm hover:shadow-md"
                  >
                    {s.cta}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
