import React from "react";
import Link from "next/link";

const data = [
  {
    initials: "JM",
    name: "Jessica Martinez",
    location: "Los Angeles, CA",
    quote:
      "My credit score increased from 520 to 680 in just 3 months! I was able to get approved for a car loan and finally got the apartment I wanted. The team was professional and kept me updated every step of the way.",
  },
  {
    initials: "RJ",
    name: "Robert Johnson",
    location: "Houston, TX",
    quote:
      "I needed business funding urgently and they delivered! Within 10 days, I had $50K to expand my restaurant. Their business funding service is a game-changer for small business owners like me.",
  },
  {
    initials: "SK",
    name: "Sarah Kim",
    location: "Miami, FL",
    quote:
      "After bankruptcy, I thought my credit was ruined forever. Credit Disputer Pro helped me rebuild from scratch. Now I have a 720 score and just bought my first home. Forever grateful!",
  },
  {
    initials: "MD",
    name: "Michael Davis",
    location: "Chicago, IL",
    quote:
      "The credit sweep service removed 12 negative items from my report! My score jumped 140 points. I can't believe how fast it worked. Highly recommend to anyone struggling with bad credit.",
  },
  {
    initials: "EP",
    name: "Emily Parker",
    location: "Atlanta, GA",
    quote:
      "Best decision ever! They consolidated all my debt into one payment and saved me $400/month. No more juggling multiple cards. My stress level went down and my credit score went up!",
  },
  {
    initials: "CT",
    name: "Carlos Torres",
    location: "Phoenix, AZ",
    quote:
      "Professional, responsive, and results-driven. They turned my credit nightmare into a success story. Went from 580 to 720 in 4 months. Now I'm approved for everything I apply for!",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-sm text-[#DC2626] font-semibold tracking-wider">
            CLIENT SUCCESS STORIES
          </h3>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E3A8A]">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-[#0F172A]/70 max-w-2xl mx-auto">
            Real results from real people who transformed their credit and
            financial future with our help.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((t, i) => (
            <div
              key={i}
              className="relative bg-white rounded-2xl shadow-lg p-8 overflow-hidden transition transform hover:shadow-xl hover:-translate-y-1"
            >
              {/* left red accent stripe */}
              <div className="absolute left-0 top-6 bottom-6 w-1 rounded-l-2xl bg-[#DC2626]"></div>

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

              <blockquote className="relative text-[#0F172A]/80 leading-relaxed mb-6 pl-6">
                <svg
                  className="absolute left-0 top-0 h-5 w-5 text-[#1E3A8A]"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path
                    d="M7.17 6A5 5 0 0112 3a5 5 0 014.83 3"
                    stroke="#1E3A8A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                “{t.quote}”
              </blockquote>

              <hr className="border-t border-[#e6eef8] mb-6" />

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-linear-to-br from-[#1E3A8A] to-[#16A34A] text-white flex items-center justify-center font-bold shadow-md">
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

        <div className="mt-12 text-center">
          <Link href="/contact" className="inline-block">
            <span className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full shadow-lg font-semibold">
              Start Your Success Story
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
