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
    <section id="services" className="py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-sm text-[#DC2626] font-semibold tracking-wider">
            OUR SERVICES
          </h3>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E3A8A]">
            Comprehensive Credit Solutions
          </h2>
          <p className="mt-4 text-[#0F172A]/70 max-w-2xl mx-auto">
            We offer expert services designed to improve your credit score,
            secure business funding, and help you achieve financial freedom.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceList.map((s) => (
            <article
              key={s.title}
              className="relative bg-white rounded-2xl shadow-sm border border-transparent overflow-hidden flex flex-col h-full transition transform hover:shadow-lg hover:-translate-y-1"
            >
              {/* top red stripe */}
              <div className="h-2 bg-[#DC2626] rounded-t-2xl" />

              <div className="p-8 flex-1 flex flex-col">
                <div
                  className="h-12 w-12 rounded-lg flex items-center justify-center mb-6"
                  aria-hidden
                >
                  {s.title === "Credit Sweep" && (
                    <div className="h-12 w-12 rounded-lg bg-[#1E3A8A] flex items-center justify-center text-white">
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
                    <div className="h-12 w-12 rounded-lg bg-[#16A34A] flex items-center justify-center text-white">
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
                    <div className="h-12 w-12 rounded-lg bg-[#1E3A8A] flex items-center justify-center text-white">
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
                    <div className="h-12 w-12 rounded-lg bg-[#16A34A] flex items-center justify-center text-white">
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

                <h3 className="text-xl font-semibold text-[#0F172A] mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-[#0F172A]/70 mb-6">{s.desc}</p>

                <div className="text-sm text-[#0F172A] font-medium mb-2">
                  Who it&apos;s for:
                </div>
                <p className="text-sm text-[#0F172A]/70 mb-4">{s.who}</p>

                <div className="text-sm text-[#0F172A] font-medium mb-2">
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
                    className="inline-flex items-center justify-center w-full bg-[#1E3A8A] hover:bg-[#163468] text-white px-4 py-3 rounded-md transition-colors font-medium"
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
