import React from "react";
import Link from "next/link";

const rows = [
  {
    bank: "Capital One",
    age: 6,
    limit: "$12,000",
    price: "$250",
    cycles: "2 cycles",
    notes: "Instant Reporting.",
  },
  {
    bank: "Credit One",
    age: 5,
    limit: "$8,000",
    price: "$325",
    cycles: "2 cycles",
    notes: "Boosts credit score instantly.",
  },
  {
    bank: "Wells Fargo",
    age: 5,
    limit: "$18,000",
    price: "$400",
    cycles: "1 cycle",
    notes: "Reports Instantly.",
  },
  {
    bank: "Capital One",
    age: 3,
    limit: "$17,000",
    price: "$500",
    cycles: "1 cycle",
    notes: "Reports Instantly.",
  },
];

const Tradelines = () => {
  return (
    <section id="tradelines" className="bg-[#f8fafc] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="overflow-x-auto -mx-6 px-6">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden divide-y divide-gray-200 min-w-225">
            {/* Header */}
            <div className="grid grid-cols-6 bg-[#1E3A8A] text-white px-8 py-4 text-sm md:text-base font-semibold rounded-t-2xl tracking-wide uppercase">
              <div className="pl-6">Tradeline Bank</div>
              <div className="text-center">Age (Years)</div>
              <div className="text-center">Limit Amount</div>
              <div className="text-center">Price</div>
              <div className="text-center">Reporting Cycles</div>
              <div className="text-center">Notes</div>
            </div>

            {/* Rows */}
            {rows.map((r, i) => (
              <div
                key={i}
                className={`grid grid-cols-6 px-8 py-5 items-center ${i % 2 ? "bg-[#fbfdff]" : "bg-white"} hover:bg-[#eef4ff]`}
              >
                {/* Bank */}
                <div className="text-[#0F172A] font-semibold pl-6 text-lg">
                  {r.bank}
                </div>

                <div className="text-center">{r.age}</div>
                <div className="text-center">{r.limit}</div>

                {/* Price + Purchase */}
                <div className="text-center">
                  <div className="text-[#0F172A] font-extrabold text-xl">
                    {r.price}
                  </div>
                  <div className="mt-3">
                    <Link
                      href="/contact"
                      className="inline-block bg-[#1E3A8A] hover:bg-[#163468] text-white px-5 py-2 rounded-full text-sm font-semibold shadow-lg"
                    >
                      Purchase Now
                    </Link>
                  </div>
                </div>

                <div className="text-center text-[#0F172A]/80">{r.cycles}</div>
                <div className="text-center text-[#0F172A]/60">{r.notes}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 bg-white rounded-2xl p-8 shadow-sm text-center border border-[#e6eef8]">
          <p className="text-[#0F172A]/70 mb-6 max-w-3xl mx-auto">
            Not sure which tradeline is right for you? Schedule a consultation
            with our credit experts for personalized recommendations.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#1E3A8A] hover:bg-[#163468] text-white px-8 py-3 rounded-lg font-semibold shadow"
          >
            Buy Tradelines
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Tradelines;
