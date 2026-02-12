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
  {
    bank: "Discover",
    age: 4,
    limit: "$15,000",
    price: "$350",
    cycles: "2 cycles",
    notes: "Fast approval & reporting.",
  },
  {
    bank: "American Express",
    age: 7,
    limit: "$20,000",
    price: "$450",
    cycles: "1 cycle",
    notes: "Premium tier account.",
  },
  {
    bank: "Chase Sapphire",
    age: 5,
    limit: "$14,000",
    price: "$375",
    cycles: "2 cycles",
    notes: "High limit boost.",
  },
];

const Tradelines = () => {
  return (
    <section
      id="tradelines"
      className="relative overflow-hidden py-24 bg-gradient-to-b from-white via-[#1E3A8A]/5 to-[#0F172A]/8"
    >
      <div
        className="absolute -left-40 top-0 w-80 h-80 rounded-full bg-[#16A34A]/8 pointer-events-none blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -right-40 -bottom-20 w-96 h-96 rounded-full bg-[#1E3A8A]/8 pointer-events-none blur-3xl"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="overflow-x-auto -mx-6 px-6">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden divide-y divide-[#e6eef8] min-w-225 border border-[#e6eef8]">
            {/* Header */}
            <div className="grid grid-cols-6 bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] text-white px-8 py-5 text-sm md:text-base font-semibold rounded-t-2xl tracking-widest uppercase">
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
                className={`grid grid-cols-6 px-8 py-6 items-center transition-colors ${
                  i % 2 ? "bg-[#f8fafc]" : "bg-white"
                } hover:bg-[#f0f7ff]`}
              >
                {/* Bank */}
                <div className="text-[#0F172A] font-bold pl-6 text-lg">
                  {r.bank}
                </div>

                <div className="text-center text-[#0F172A]/80 font-medium">
                  {r.age}
                </div>
                <div className="text-center text-[#0F172A]/80 font-medium">
                  {r.limit}
                </div>

                {/* Price + Purchase */}
                <div className="text-center">
                  <div className="text-[#1E3A8A] font-extrabold text-xl">
                    {r.price}
                  </div>
                  <div className="mt-3">
                    <Link
                      href="/contact"
                      className="inline-block bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] hover:from-[#163468] hover:to-[#0a0e1a] text-white px-5 py-2 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-all"
                    >
                      Purchase Now
                    </Link>
                  </div>
                </div>

                <div className="text-center text-[#0F172A]/70 font-medium">
                  {r.cycles}
                </div>
                <div className="text-center text-[#0F172A]/60 text-sm">
                  {r.notes}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 shadow-md text-center border border-[#e6eef8]">
          <p className="text-[#0F172A]/70 mb-6 max-w-3xl mx-auto text-lg">
            Not sure which tradeline is right for you? Schedule a consultation
            with our credit experts for personalized recommendations.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] hover:from-[#163468] hover:to-[#0a0e1a] text-white px-8 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all"
          >
            Buy Tradelines
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Tradelines;
