"use client";

import React, { useState } from "react";
import Link from "next/link";

const faqData = [
  {
    question: "How long does credit repair take?",
    answer:
      "Most clients see results within 30-60 days. However, the timeline depends on the complexity of your credit issues. Some cases may take 3-6 months for optimal results. We provide monthly updates and work diligently to achieve the fastest possible improvement.",
  },
  {
    question: "Is credit repair legal?",
    answer:
      "Yes, credit repair is 100% legal! The Fair Credit Reporting Act (FCRA) gives you the right to dispute inaccurate, unverifiable, or unfair information on your credit report. We follow all federal and state regulations to ensure compliance.",
  },
  {
    question: "How much does credit repair cost?",
    answer:
      "Our pricing is transparent and competitive. We offer monthly payment plans starting at $99/month with no setup fees. The exact cost depends on the service package you choose. We also offer a money-back guarantee if we can't remove at least one negative item.",
  },
  {
    question: "What credit score do I need to qualify?",
    answer:
      "We work with clients at all credit levels! Whether your score is 400 or 700, we can help. Our services are designed for anyone looking to improve their credit, remove negative items, or optimize their credit profile for major purchases.",
  },
  {
    question: "Can you guarantee results?",
    answer:
      "While we cannot guarantee specific results (no legitimate company can), we have a 97% success rate in removing at least one negative item. We offer a money-back guarantee if we fail to remove any negative items within the first 90 days.",
  },
  {
    question: "What items can be removed from my credit report?",
    answer:
      "We can challenge and potentially remove: late payments, collections, charge-offs, bankruptcies, foreclosures, repossessions, hard inquiries, and other negative items that are inaccurate, unverifiable, or outdated. Each case is unique and evaluated individually.",
  },
  {
    question: "Will credit repair hurt my score?",
    answer:
      "No! Legitimate credit repair does not hurt your credit score. Disputing inaccurate information is your legal right and does not negatively impact your score. In fact, removing negative items typically results in a significant score increase.",
  },
  {
    question: "Do you offer a money-back guarantee?",
    answer:
      "Yes! We offer a 90-day money-back guarantee. If we don't remove at least one negative item from your credit report within 90 days, you'll receive a full refund. We're confident in our ability to deliver results.",
  },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="relative py-20 bg-gradient-to-b from-white via-[#1E3A8A]/5 to-[#0F172A]/8 overflow-hidden"
    >
      {/* Decorative orbs */}
      <div className="absolute -left-40 top-10 w-80 h-80 rounded-full bg-[#16A34A]/8 pointer-events-none blur-3xl"></div>
      <div className="absolute -right-40 bottom-0 w-80 h-80 rounded-full bg-[#1E3A8A]/8 pointer-events-none blur-3xl"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 rounded-full bg-[#DC2626]/10 mb-4">
            <h3 className="text-sm text-[#DC2626] font-semibold tracking-wider">
              FREQUENTLY ASKED QUESTIONS
            </h3>
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-[#1E3A8A] via-[#0F172A] to-[#1E3A8A] bg-clip-text text-transparent">
            Got Questions? We&apos;ve Got Answers
          </h2>
          <p className="mt-4 text-[#0F172A]/70 max-w-2xl mx-auto text-lg">
            Everything you need to know about our credit repair services and
            process.
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`rounded-2xl transition-all transform ${
                openIndex === index
                  ? "border-2 border-[#1E3A8A] bg-white/95 backdrop-blur shadow-lg"
                  : "border border-[#1E3A8A]/10 bg-white/95 backdrop-blur shadow-md hover:shadow-lg hover:border-[#1E3A8A]/20"
              }`}
            >
              {/* Top gradient accent */}
              <div className="absolute -left-0 top-0 w-full h-0.5 bg-gradient-to-r from-[#1E3A8A] via-[#16A34A] to-transparent rounded-t-2xl"></div>

              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between px-6 py-4 md:px-8 md:py-6 relative"
              >
                <h3 className="text-lg font-semibold text-[#0F172A] text-left">
                  {item.question}
                </h3>
                <div
                  className={`text-[#1E3A8A] text-2xl shrink-0 ml-4 font-bold transition-transform duration-300 ${
                    openIndex === index ? "rotate-45" : ""
                  }`}
                >
                  +
                </div>
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 md:px-8 md:pb-6 border-t border-[#1E3A8A]/10">
                  <p className="text-[#0F172A]/75 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-[#0F172A]/70 mb-6 font-medium text-lg">
            Still have questions?
          </p>
          <Link href="/contact" className="inline-block">
            <span className="bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] hover:from-[#163468] hover:to-[#0a0e1a] text-white px-8 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all">
              Contact Us
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
