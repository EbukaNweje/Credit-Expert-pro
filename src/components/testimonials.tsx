import React from "react";
import Link from "next/link";

const data = [
  {
    initials: "JM",
    name: "Jessica Martinez",
    location: "Los Angeles, CA",
    quote:
      "Within 90 days, my credit score jumped from 520 to 680. I got approved for my car loan and my dream apartment. The transparency and consistent updates made all the difference.",
  },
  {
    initials: "RJ",
    name: "Robert Johnson",
    location: "Houston, TX",
    quote:
      "I needed emergency business capital fast. They processed my application in 10 days and delivered $50K. This service literally saved my restaurant from closing.",
  },
  {
    initials: "SK",
    name: "Sarah Kim",
    location: "Miami, FL",
    quote:
      "Post-bankruptcy rebuild felt impossible until I found them. They systematically fixed my credit profile. From 580 to 720 in 4 months—now I own my home.",
  },
  {
    initials: "MD",
    name: "Michael Davis",
    location: "Chicago, IL",
    quote:
      "12 negative items removed from my report. 140-point score increase. The speed and effectiveness of their credit sweep was incredible. Highly recommended.",
  },
  {
    initials: "EP",
    name: "Emily Parker",
    location: "Atlanta, GA",
    quote:
      "They consolidated my debt into one simple payment. Saved $400/month and eliminated the financial chaos. My stress is gone and my credit is better.",
  },
  {
    initials: "CT",
    name: "Carlos Torres",
    location: "Phoenix, AZ",
    quote:
      "Turned my credit disaster into a success story. Professional, responsive, results-driven. From 580 to 720 in 4 months. Now every application is approved.",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="relative py-20 bg-gradient-to-b from-white via-[#1E3A8A]/5 to-[#0F172A]/8 overflow-hidden"
    >
      {/* Decorative orbs */}
      <div className="absolute -left-40 top-20 w-80 h-80 rounded-full bg-[#16A34A]/8 pointer-events-none blur-3xl"></div>
      <div className="absolute -right-40 bottom-20 w-80 h-80 rounded-full bg-[#1E3A8A]/8 pointer-events-none blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 rounded-full bg-[#DC2626]/10 mb-4">
            <h3 className="text-sm text-[#DC2626] font-semibold tracking-wider">
              CLIENT SUCCESS STORIES
            </h3>
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-[#1E3A8A] via-[#0F172A] to-[#1E3A8A] bg-clip-text text-transparent">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-[#0F172A]/70 max-w-2xl mx-auto text-lg">
            Real results from real people who transformed their credit and
            financial future with our help.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((t, i) => (
            <div
              key={i}
              className="relative bg-white/95 backdrop-blur rounded-2xl shadow-lg p-8 overflow-hidden transition-all transform hover:shadow-2xl hover:-translate-y-2 border border-[#1E3A8A]/10 hover:border-[#1E3A8A]/20"
            >
              {/* Gradient top accent stripe */}
              <div className="absolute left-0 top-0 w-full h-1 bg-gradient-to-r from-[#1E3A8A] via-[#16A34A] to-[#DC2626]"></div>
              {/* left subtle accent stripe */}
              <div className="absolute left-0 top-6 bottom-6 w-0.5 rounded-l-2xl bg-gradient-to-b from-[#1E3A8A] to-[#16A34A]"></div>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {/* 5 stars */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#DC2626"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847 1.417 8.261L12 19.02 4.583 23.856 6 15.595 0 9.748l8.332-1.73L12 .587z" />
                  </svg>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#DC2626"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847 1.417 8.261L12 19.02 4.583 23.856 6 15.595 0 9.748l8.332-1.73L12 .587z" />
                  </svg>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#DC2626"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847 1.417 8.261L12 19.02 4.583 23.856 6 15.595 0 9.748l8.332-1.73L12 .587z" />
                  </svg>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#DC2626"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847 1.417 8.261L12 19.02 4.583 23.856 6 15.595 0 9.748l8.332-1.73L12 .587z" />
                  </svg>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#DC2626"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847 1.417 8.261L12 19.02 4.583 23.856 6 15.595 0 9.748l8.332-1.73L12 .587z" />
                  </svg>
                </div>

                <div className="text-xs text-[#0F172A]/70 font-medium">
                  Verified client
                </div>
              </div>

              <blockquote className="relative text-[#0F172A]/80 leading-relaxed mb-6 pl-6 font-medium">
                <svg
                  className="absolute left-0 top-0 h-5 w-5 text-[#1E3A8A]/40"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path d="M7.17 6A5 5 0 0112 3a5 5 0 014.83 3" />
                </svg>
                “{t.quote}”
              </blockquote>

              <div className="border-t border-[#1E3A8A]/10 mb-6"></div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#16A34A] text-white flex items-center justify-center font-bold shadow-md text-sm">
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-[#0F172A]">{t.name}</div>
                  <div className="text-sm text-[#0F172A]/60">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/contact" className="inline-block">
            <span className="bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] hover:from-[#163468] hover:to-[#0a0e1a] text-white px-8 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all">
              Start Your Success Story
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
