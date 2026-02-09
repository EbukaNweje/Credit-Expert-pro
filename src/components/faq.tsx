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
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-sm text-red-600 font-semibold tracking-wider">
            FREQUENTLY ASKED QUESTIONS
          </h3>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
            Got Questions? We&apos;ve Got Answers
          </h2>
          <p className="mt-4 text-slate-500">
            Everything you need to know about our credit repair services and
            process.
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`rounded-2xl transition ${
                openIndex === index
                  ? "border-2 border-red-600 bg-white"
                  : "border border-gray-200 bg-white"
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between px-6 py-4 md:px-8 md:py-6"
              >
                <h3 className="text-lg font-semibold text-slate-900 text-left">
                  {item.question}
                </h3>
                <div
                  className={`text-red-600 text-2xl shrink-0 ml-4 ${openIndex === index ? "block" : "block"}`}
                >
                  {openIndex === index ? "✕" : "+"}
                </div>
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 md:px-8 md:pb-6 border-t border-gray-200">
                  <p className="text-slate-600 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-6">Still have questions?</p>
          <Link href="/contact" className="inline-block">
            <span className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg">
              Contact Us
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
